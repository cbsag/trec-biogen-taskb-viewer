export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AccessStatus = "pending" | "approved" | "blocked";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          access_status: AccessStatus;
          avatar_url: string | null;
          created_at: string;
          email: string | null;
          full_name: string | null;
          id: string;
          organization: string | null;
          role: string | null;
          updated_at: string;
          use_case: string | null;
        };
        Insert: {
          access_status?: AccessStatus;
          avatar_url?: string | null;
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id: string;
          organization?: string | null;
          role?: string | null;
          updated_at?: string;
          use_case?: string | null;
        };
        Update: {
          access_status?: AccessStatus;
          avatar_url?: string | null;
          email?: string | null;
          full_name?: string | null;
          organization?: string | null;
          role?: string | null;
          updated_at?: string;
          use_case?: string | null;
        };
        Relationships: [];
      };
      access_requests: {
        Row: {
          created_at: string;
          email: string;
          full_name: string | null;
          id: string;
          organization: string | null;
          role: string | null;
          status: AccessStatus;
          updated_at: string;
          use_case: string | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          email: string;
          full_name?: string | null;
          id?: string;
          organization?: string | null;
          role?: string | null;
          status?: AccessStatus;
          updated_at?: string;
          use_case?: string | null;
          user_id?: string | null;
        };
        Update: {
          email?: string;
          full_name?: string | null;
          organization?: string | null;
          role?: string | null;
          status?: AccessStatus;
          updated_at?: string;
          use_case?: string | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
      saved_questions: {
        Row: {
          created_at: string;
          id: string;
          question: string;
          topic_id: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          question: string;
          topic_id?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          question?: string;
          topic_id?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      saved_answers: {
        Row: {
          answer_text: string;
          created_at: string;
          evidence_pmids: string[];
          id: string;
          question_id: string | null;
          system_id: string | null;
          user_id: string;
        };
        Insert: {
          answer_text: string;
          created_at?: string;
          evidence_pmids?: string[];
          id?: string;
          question_id?: string | null;
          system_id?: string | null;
          user_id: string;
        };
        Update: {
          answer_text?: string;
          evidence_pmids?: string[];
          question_id?: string | null;
          system_id?: string | null;
        };
        Relationships: [];
      };
      usage_events: {
        Row: {
          created_at: string;
          event_type: string;
          id: string;
          metadata: Json;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          event_type: string;
          id?: string;
          metadata?: Json;
          user_id: string;
        };
        Update: {
          event_type?: string;
          metadata?: Json;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      access_status: AccessStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
