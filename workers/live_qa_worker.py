#!/usr/bin/env python3
"""Local BioEvidence worker for live QA orchestration.

This worker proves the live queue and realtime update path. Replace
run_pipeline with the MacBook Pyserini/PubMed/reranking/generation pipeline
when those pieces are ready.
"""

from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any


BASE_URL = os.environ.get("BIOEVIDENCE_BASE_URL", "http://localhost:3000").rstrip("/")
WORKER_SECRET = os.environ.get("LIVE_QA_WORKER_SECRET", "")
WORKER_ID = os.environ.get("BIOEVIDENCE_WORKER_ID", "macbook-worker")


def request_json(
    method: str,
    path: str,
    payload: dict[str, Any] | None = None,
    authorized: bool = True,
) -> dict[str, Any]:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Content-Type": "application/json"}
    if authorized:
        headers["Authorization"] = f"Bearer {WORKER_SECRET}"

    request = urllib.request.Request(
        f"{BASE_URL}{path}",
        data=data,
        headers=headers,
        method=method,
    )

    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"{method} {path} failed: {error.code} {body}") from error


def claim_next_job() -> dict[str, Any] | None:
    params = urllib.parse.urlencode({"worker_id": WORKER_ID})
    payload = request_json("GET", f"/api/live/worker/jobs/next?{params}")
    return payload.get("job")


def update_job(job_id: str, payload: dict[str, Any]) -> dict[str, Any]:
    return request_json("PATCH", f"/api/live/worker/jobs/{job_id}", payload)


def event(job_id: str, stage: str, title: str, detail: str, status: str = "running"):
    update_job(
        job_id,
        {
            "event": {
                "detail": detail,
                "stage": stage,
                "status": status,
                "title": title,
            }
        },
    )


def pubmed_sources(question: str) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode({"sentence": question, "retmax": "5"})
    payload = request_json("GET", f"/api/cite?{params}", authorized=False)
    citations = payload.get("citations", [])
    sources = []
    for citation in citations:
        pmid = str(citation.get("pmid", "")).strip()
        if not pmid:
            continue
        sources.append(
            {
                "journal": citation.get("journal"),
                "metadata": {"doi": citation.get("doi")},
                "pmid": pmid,
                "publication_year": citation.get("year"),
                "snippet": citation.get("abstract") or citation.get("title"),
                "title": citation.get("title"),
                "url": citation.get("url"),
            }
        )
    return sources


def run_pipeline(job: dict[str, Any]) -> None:
    job_id = job["id"]
    question = job["question"]

    event(
        job_id,
        "reformulate",
        "Reformulating question",
        "Building focused biomedical search perspectives from the submitted question.",
        "running",
    )
    time.sleep(1.2)

    event(
        job_id,
        "common_retrieval",
        "Running common PubMed retrieval",
        "Submitting the question to the lexical PubMed search path and collecting candidate articles.",
        "running",
    )
    sources = pubmed_sources(question)
    update_job(
        job_id,
        {
            "event": {
                "detail": f"Collected {len(sources)} PubMed-linked candidates.",
                "stage": "common_retrieval",
                "status": "completed",
                "title": "PubMed candidates collected",
            },
            "sources": sources,
        },
    )
    time.sleep(1.0)

    event(
        job_id,
        "rerank",
        "Prioritizing evidence",
        "Ranking retrieved candidates before answer composition.",
        "completed",
    )
    time.sleep(1.0)

    event(
        job_id,
        "generate",
        "Generating cited answer",
        "Composing the response while keeping the evidence trail attached.",
        "running",
    )
    time.sleep(1.4)

    source_note = (
        f"BioEvidence retrieved {len(sources)} PubMed-linked sources relevant to "
        f"this question. Review the evidence list before drawing a biomedical "
        f"conclusion."
    )
    if sources:
        source_note += f" The first retrieved source is PMID {sources[0]['pmid']}."

    update_job(
        job_id,
        {
            "answerCitations": [{"pmids": [source["pmid"] for source in sources]}],
            "answerText": source_note,
            "event": {
                "detail": "Answer and evidence trail are ready for review.",
                "stage": "complete",
                "status": "completed",
                "title": "Answer ready",
            },
            "status": "completed",
        },
    )


def main() -> int:
    if not WORKER_SECRET:
        print("Set LIVE_QA_WORKER_SECRET before starting the worker.", file=sys.stderr)
        return 2

    run_once = "--once" in sys.argv
    print(f"BioEvidence worker listening at {BASE_URL} as {WORKER_ID}")

    while True:
        job = claim_next_job()
        if not job:
            if run_once:
                print("No queued jobs.")
                return 0
            time.sleep(3)
            continue

        job_id = job["id"]
        print(f"Running job {job_id}: {job['question']}")
        try:
            run_pipeline(job)
        except Exception as error:  # noqa: BLE001 - worker must report failures.
            update_job(
                job_id,
                {
                    "errorMessage": str(error),
                    "event": {
                        "detail": str(error),
                        "stage": "failed",
                        "status": "failed",
                        "title": "Worker failed",
                    },
                    "status": "failed",
                },
            )
            print(f"Job {job_id} failed: {error}", file=sys.stderr)

        if run_once:
            return 0


if __name__ == "__main__":
    raise SystemExit(main())
