export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          actor_id: string
          created_at: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          project_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          created_at?: string
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          project_id: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_call_log: {
        Row: {
          byok_user: boolean
          calling_function: string
          created_at: string
          duration_ms: number | null
          error_code: string | null
          fallback_provider: string | null
          id: string
          primary_provider: string
          snapshot_len: number
          used_provider: string
          user_id: string
          was_truncated: boolean
        }
        ComputedFields: never
        Insert: {
          byok_user?: boolean
          calling_function?: string
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          fallback_provider?: string | null
          id?: string
          primary_provider?: string
          snapshot_len?: number
          used_provider?: string
          user_id: string
          was_truncated?: boolean
        }
        Update: {
          byok_user?: boolean
          calling_function?: string
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          fallback_provider?: string | null
          id?: string
          primary_provider?: string
          snapshot_len?: number
          used_provider?: string
          user_id?: string
          was_truncated?: boolean
        }
        Relationships: []
      }
      assistant_runs: {
        Row: {
          created_at: string
          id: string
          result_json: NonNullable<Json>
          snapshot_json: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          result_json?: NonNullable<Json>
          snapshot_json?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          result_json?: NonNullable<Json>
          snapshot_json?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      attachments: {
        Row: {
          created_at: string
          deleted_at: string | null
          entity_id: string
          entity_type: string
          file_name: string
          file_size_bytes: number | null
          file_type: string | null
          file_url: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          file_name: string
          file_size_bytes?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          file_name?: string
          file_size_bytes?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          account_name: string
          bank_name: string
          created_at: string
          currency: string
          deleted_at: string | null
          id: string
          last4: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string
          bank_name: string
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          last4?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          account_name?: string
          bank_name?: string
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          last4?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bank_statement_imports: {
        Row: {
          bank_account_id: string
          created_at: string
          deleted_at: string | null
          error_message: string | null
          file_path: string
          file_type: string
          id: string
          imported_at: string
          stats_json: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bank_account_id: string
          created_at?: string
          deleted_at?: string | null
          error_message?: string | null
          file_path: string
          file_type?: string
          id?: string
          imported_at?: string
          stats_json?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bank_account_id?: string
          created_at?: string
          deleted_at?: string | null
          error_message?: string | null
          file_path?: string
          file_type?: string
          id?: string
          imported_at?: string
          stats_json?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_statement_imports_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_transactions: {
        Row: {
          amount: number
          balance: number | null
          bank_account_id: string
          category: string | null
          created_at: string
          deleted_at: string | null
          description: string
          finance_entry_id: string | null
          fingerprint_hash: string
          id: string
          import_id: string
          merchant: string | null
          reference: string | null
          txn_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          balance?: number | null
          bank_account_id: string
          category?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string
          finance_entry_id?: string | null
          fingerprint_hash: string
          id?: string
          import_id: string
          merchant?: string | null
          reference?: string | null
          txn_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          balance?: number | null
          bank_account_id?: string
          category?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string
          finance_entry_id?: string | null
          fingerprint_hash?: string
          id?: string
          import_id?: string
          merchant?: string | null
          reference?: string | null
          txn_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_transactions_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_transactions_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "bank_statement_imports"
            referencedColumns: ["id"]
          },
        ]
      }
      beta_testers: {
        Row: {
          assisted_ai_expires_at: string | null
          assisted_ai_remaining: number
          assisted_ai_used: number
          cohort_tag: string
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assisted_ai_expires_at?: string | null
          assisted_ai_remaining?: number
          assisted_ai_used?: number
          cohort_tag?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          assisted_ai_expires_at?: string | null
          assisted_ai_remaining?: number
          assisted_ai_used?: number
          cohort_tag?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      business_cases: {
        Row: {
          created_at: string
          customer: string
          deleted_at: string | null
          id: string
          model: string
          offer: string
          problem: string
          project_id: string
          risks_json: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer?: string
          deleted_at?: string | null
          id?: string
          model?: string
          offer?: string
          problem?: string
          project_id: string
          risks_json?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          customer?: string
          deleted_at?: string | null
          id?: string
          model?: string
          offer?: string
          problem?: string
          project_id?: string
          risks_json?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_cases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          reference_code: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          reference_code?: string | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          reference_code?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      compliance_reminders: {
        Row: {
          created_at: string
          deleted_at: string | null
          due_date: string
          id: string
          is_done: boolean
          label: string
          notes: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          due_date: string
          id?: string
          is_done?: boolean
          label: string
          notes?: string | null
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          due_date?: string
          id?: string
          is_done?: boolean
          label?: string
          notes?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      debts: {
        Row: {
          created_at: string
          deleted_at: string | null
          due_day: number | null
          id: string
          interest_rate: number | null
          lender_name: string
          notes: string | null
          principal: number
          repayment_amount: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          due_day?: number | null
          id?: string
          interest_rate?: number | null
          lender_name: string
          notes?: string | null
          principal?: number
          repayment_amount?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          due_day?: number | null
          id?: string
          interest_rate?: number | null
          lender_name?: string
          notes?: string | null
          principal?: number
          repayment_amount?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_accounts: {
        Row: {
          created_at: string
          deleted_at: string | null
          display_name: string | null
          email_address: string
          history_id: string | null
          id: string
          label: string | null
          last_sync_at: string | null
          provider: string
          refresh_token_encrypted: string | null
          scopes: string[] | null
          status: string
          token_encrypted: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          email_address: string
          history_id?: string | null
          id?: string
          label?: string | null
          last_sync_at?: string | null
          provider?: string
          refresh_token_encrypted?: string | null
          scopes?: string[] | null
          status?: string
          token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          email_address?: string
          history_id?: string | null
          id?: string
          label?: string | null
          last_sync_at?: string | null
          provider?: string
          refresh_token_encrypted?: string | null
          scopes?: string[] | null
          status?: string
          token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_action_log: {
        Row: {
          action_type: string
          created_at: string
          deleted_at: string | null
          email_id: string
          id: string
          related_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          deleted_at?: string | null
          email_id: string
          id?: string
          related_id?: string | null
          user_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          deleted_at?: string | null
          email_id?: string
          id?: string
          related_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_action_log_email_id_fkey"
            columns: ["email_id"]
            isOneToOne: false
            referencedRelation: "email_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      email_extracts: {
        Row: {
          confidence: number
          created_at: string
          deleted_at: string | null
          detected_type: string
          email_id: string
          entities_json: NonNullable<Json>
          id: string
          prompt_version: string
          requires_user_confirmation: boolean
          selected_account_last4: string | null
          suggested_routes_json: NonNullable<Json>
          summary: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          created_at?: string
          deleted_at?: string | null
          detected_type?: string
          email_id: string
          entities_json?: NonNullable<Json>
          id?: string
          prompt_version?: string
          requires_user_confirmation?: boolean
          selected_account_last4?: string | null
          suggested_routes_json?: NonNullable<Json>
          summary?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          confidence?: number
          created_at?: string
          deleted_at?: string | null
          detected_type?: string
          email_id?: string
          entities_json?: NonNullable<Json>
          id?: string
          prompt_version?: string
          requires_user_confirmation?: boolean
          selected_account_last4?: string | null
          suggested_routes_json?: NonNullable<Json>
          summary?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_extracts_email_id_fkey"
            columns: ["email_id"]
            isOneToOne: false
            referencedRelation: "email_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      email_inbox_items: {
        Row: {
          account_id: string | null
          created_at: string
          id: string
          last_touched_at: string
          project_id: string | null
          source: string
          source_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          created_at?: string
          id?: string
          last_touched_at?: string
          project_id?: string | null
          source?: string
          source_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          id?: string
          last_touched_at?: string
          project_id?: string | null
          source?: string
          source_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_inbox_items_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_inbox_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      email_messages: {
        Row: {
          account_id: string
          body_preview: string | null
          category: string | null
          cc: string[] | null
          created_at: string
          date: string
          deleted_at: string | null
          followup_due_date: string | null
          gmail_message_id: string | null
          gmail_thread_id: string | null
          has_body: boolean | null
          id: string
          intent: string | null
          internal_date: number | null
          is_archived: boolean
          is_read: boolean
          is_starred: boolean
          label_ids: string[] | null
          labels: string[] | null
          message_id: string
          permalink: string | null
          raw_size: number | null
          recipients: string[] | null
          sender: string
          snippet: string | null
          snoozed_until: string | null
          subject: string
          thread_id: string | null
          updated_at: string
          urgency: string | null
          user_id: string
          waiting_on: boolean
        }
        ComputedFields: never
        Insert: {
          account_id: string
          body_preview?: string | null
          category?: string | null
          cc?: string[] | null
          created_at?: string
          date?: string
          deleted_at?: string | null
          followup_due_date?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          has_body?: boolean | null
          id?: string
          intent?: string | null
          internal_date?: number | null
          is_archived?: boolean
          is_read?: boolean
          is_starred?: boolean
          label_ids?: string[] | null
          labels?: string[] | null
          message_id: string
          permalink?: string | null
          raw_size?: number | null
          recipients?: string[] | null
          sender?: string
          snippet?: string | null
          snoozed_until?: string | null
          subject?: string
          thread_id?: string | null
          updated_at?: string
          urgency?: string | null
          user_id: string
          waiting_on?: boolean
        }
        Update: {
          account_id?: string
          body_preview?: string | null
          category?: string | null
          cc?: string[] | null
          created_at?: string
          date?: string
          deleted_at?: string | null
          followup_due_date?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          has_body?: boolean | null
          id?: string
          intent?: string | null
          internal_date?: number | null
          is_archived?: boolean
          is_read?: boolean
          is_starred?: boolean
          label_ids?: string[] | null
          labels?: string[] | null
          message_id?: string
          permalink?: string | null
          raw_size?: number | null
          recipients?: string[] | null
          sender?: string
          snippet?: string | null
          snoozed_until?: string | null
          subject?: string
          thread_id?: string | null
          updated_at?: string
          urgency?: string | null
          user_id?: string
          waiting_on?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "email_messages_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_oauth_tokens: {
        Row: {
          access_token: string
          account_id: string
          created_at: string
          id: string
          refresh_token: string
          scopes: string[] | null
          token_expiry: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          account_id: string
          created_at?: string
          id?: string
          refresh_token?: string
          scopes?: string[] | null
          token_expiry?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          account_id?: string
          created_at?: string
          id?: string
          refresh_token?: string
          scopes?: string[] | null
          token_expiry?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_oauth_tokens_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_client_links: {
        Row: {
          client_id: string
          created_at: string
          deleted_at: string | null
          entity_id: string
          entity_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_client_links_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_tags: {
        Row: {
          created_at: string
          deleted_at: string | null
          entity_id: string
          entity_type: string
          id: string
          tag_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          tag_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          tag_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      executive_context: {
        Row: {
          context_key: string
          context_value: string
          created_at: string
          deleted_at: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context_key: string
          context_value: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          context_key?: string
          context_value?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      extension_pairing_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      extension_tokens: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          revoked_at: string | null
          token_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          revoked_at?: string | null
          token_hash: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          revoked_at?: string | null
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      finance_budget_events: {
        Row: {
          amount: number
          budget_item_id: string
          created_at: string
          deleted_at: string | null
          due_at: string
          id: string
          notes: string | null
          paid_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          budget_item_id: string
          created_at?: string
          deleted_at?: string | null
          due_at: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          budget_item_id?: string
          created_at?: string
          deleted_at?: string | null
          due_at?: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_budget_events_budget_item_id_fkey"
            columns: ["budget_item_id"]
            isOneToOne: false
            referencedRelation: "finance_budget_items"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_budget_items: {
        Row: {
          amount: number
          autopay: boolean
          cadence: string
          category: string | null
          created_at: string
          currency: string
          deleted_at: string | null
          description: string | null
          due_date_custom: string | null
          due_day_of_month: number | null
          due_month_of_year: number | null
          end_date: string | null
          id: string
          name: string
          notify_days_before: number
          start_date: string
          status: string
          type: string
          updated_at: string
          user_id: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          autopay?: boolean
          cadence?: string
          category?: string | null
          created_at?: string
          currency?: string
          deleted_at?: string | null
          description?: string | null
          due_date_custom?: string | null
          due_day_of_month?: number | null
          due_month_of_year?: number | null
          end_date?: string | null
          id?: string
          name: string
          notify_days_before?: number
          start_date?: string
          status?: string
          type?: string
          updated_at?: string
          user_id: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          autopay?: boolean
          cadence?: string
          category?: string | null
          created_at?: string
          currency?: string
          deleted_at?: string | null
          description?: string | null
          due_date_custom?: string | null
          due_day_of_month?: number | null
          due_month_of_year?: number | null
          end_date?: string | null
          id?: string
          name?: string
          notify_days_before?: number
          start_date?: string
          status?: string
          type?: string
          updated_at?: string
          user_id?: string
          vendor?: string | null
        }
        Relationships: []
      }
      finance_entries: {
        Row: {
          amount: number
          category: string
          created_at: string
          deleted_at: string | null
          entry_date: string
          id: string
          notes: string | null
          source: string
          source_chat_key: string | null
          source_email_id: string | null
          source_message_hash: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          deleted_at?: string | null
          entry_date?: string
          id?: string
          notes?: string | null
          source?: string
          source_chat_key?: string | null
          source_email_id?: string | null
          source_message_hash?: string | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          deleted_at?: string | null
          entry_date?: string
          id?: string
          notes?: string | null
          source?: string
          source_chat_key?: string | null
          source_email_id?: string | null
          source_message_hash?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      finance_notes: {
        Row: {
          content: string
          created_at: string
          deleted_at: string | null
          id: string
          note_month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          note_month?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          note_month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      finance_profiles: {
        Row: {
          bankability: string
          created_at: string
          currency: string
          deleted_at: string | null
          id: string
          payroll_employer: boolean
          provisional_tax: boolean
          role_profile: string
          updated_at: string
          user_id: string
          vat_registered: boolean
        }
        ComputedFields: never
        Insert: {
          bankability?: string
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          payroll_employer?: boolean
          provisional_tax?: boolean
          role_profile?: string
          updated_at?: string
          user_id: string
          vat_registered?: boolean
        }
        Update: {
          bankability?: string
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          payroll_employer?: boolean
          provisional_tax?: boolean
          role_profile?: string
          updated_at?: string
          user_id?: string
          vat_registered?: boolean
        }
        Relationships: []
      }
      financial_models: {
        Row: {
          assumptions_json: NonNullable<Json>
          cashflow_json: NonNullable<Json>
          created_at: string
          currency: string
          deleted_at: string | null
          funding_target_amount: number | null
          id: string
          monthly_costs_json: NonNullable<Json>
          pricing_json: NonNullable<Json>
          project_id: string
          runway_months: number | null
          startup_costs_json: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assumptions_json?: NonNullable<Json>
          cashflow_json?: NonNullable<Json>
          created_at?: string
          currency?: string
          deleted_at?: string | null
          funding_target_amount?: number | null
          id?: string
          monthly_costs_json?: NonNullable<Json>
          pricing_json?: NonNullable<Json>
          project_id: string
          runway_months?: number | null
          startup_costs_json?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          assumptions_json?: NonNullable<Json>
          cashflow_json?: NonNullable<Json>
          created_at?: string
          currency?: string
          deleted_at?: string | null
          funding_target_amount?: number | null
          id?: string
          monthly_costs_json?: NonNullable<Json>
          pricing_json?: NonNullable<Json>
          project_id?: string
          runway_months?: number | null
          startup_costs_json?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_models_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      funding_cache: {
        Row: {
          created_at: string
          eligibility: string | null
          expires_at: string | null
          fetched_at: string
          funding_type: string
          id: string
          org_name: string
          program_name: string
          project_id: string | null
          region: string
          source_name: string | null
          source_url: string
          summary: string
          ticket_size_range: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eligibility?: string | null
          expires_at?: string | null
          fetched_at?: string
          funding_type?: string
          id?: string
          org_name: string
          program_name: string
          project_id?: string | null
          region?: string
          source_name?: string | null
          source_url: string
          summary?: string
          ticket_size_range?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          eligibility?: string | null
          expires_at?: string | null
          fetched_at?: string
          funding_type?: string
          id?: string
          org_name?: string
          program_name?: string
          project_id?: string | null
          region?: string
          source_name?: string | null
          source_url?: string
          summary?: string
          ticket_size_range?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "funding_cache_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      funding_packs: {
        Row: {
          ask_amount: number | null
          created_at: string
          deadline: string | null
          deleted_at: string | null
          id: string
          milestones_json: NonNullable<Json>
          project_id: string
          status: string
          updated_at: string
          use_of_funds_json: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ask_amount?: number | null
          created_at?: string
          deadline?: string | null
          deleted_at?: string | null
          id?: string
          milestones_json?: NonNullable<Json>
          project_id: string
          status?: string
          updated_at?: string
          use_of_funds_json?: NonNullable<Json>
          user_id: string
        }
        Update: {
          ask_amount?: number | null
          created_at?: string
          deadline?: string | null
          deleted_at?: string | null
          id?: string
          milestones_json?: NonNullable<Json>
          project_id?: string
          status?: string
          updated_at?: string
          use_of_funds_json?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "funding_packs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      google_contacts_accounts: {
        Row: {
          created_at: string
          deleted_at: string | null
          display_name: string | null
          email_address: string
          id: string
          last_pull_at: string | null
          last_push_at: string | null
          next_sync_token: string | null
          refresh_token_encrypted: string | null
          scopes: string[]
          status: string
          token_encrypted: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          email_address: string
          id?: string
          last_pull_at?: string | null
          last_push_at?: string | null
          next_sync_token?: string | null
          refresh_token_encrypted?: string | null
          scopes?: string[]
          status?: string
          token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          display_name?: string | null
          email_address?: string
          id?: string
          last_pull_at?: string | null
          last_push_at?: string | null
          next_sync_token?: string | null
          refresh_token_encrypted?: string | null
          scopes?: string[]
          status?: string
          token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hub_contact_links: {
        Row: {
          app_key: string
          created_at: string
          hub_contact_id: string
          last_pulled_at: string | null
          last_pushed_at: string | null
          remote_id: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          created_at?: string
          hub_contact_id: string
          last_pulled_at?: string | null
          last_pushed_at?: string | null
          remote_id: string
        }
        Update: {
          app_key?: string
          created_at?: string
          hub_contact_id?: string
          last_pulled_at?: string | null
          last_pushed_at?: string | null
          remote_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hub_contact_links_hub_contact_id_fkey"
            columns: ["hub_contact_id"]
            isOneToOne: false
            referencedRelation: "hub_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_contacts: {
        Row: {
          assigned_to: string | null
          consent_email: boolean
          consent_sms: boolean
          consent_whatsapp: boolean
          contact_confidence: string | null
          contact_source: string | null
          contact_type: string
          created_at: string
          email: string | null
          first_name: string | null
          full_name: string
          id: string
          is_deleted: boolean
          last_name: string | null
          last_synced_at: string | null
          lead_type: string | null
          name_needs_confirmation: boolean
          notes: string | null
          phone_e164: string | null
          source_app: string
          source_id: string | null
          stage_id: string | null
          tags: string[]
          temperature: string | null
          unsubscribed_channels: string[]
          updated_at: string
          version: number
          whatsapp_display_name: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          consent_email?: boolean
          consent_sms?: boolean
          consent_whatsapp?: boolean
          contact_confidence?: string | null
          contact_source?: string | null
          contact_type: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          full_name: string
          id?: string
          is_deleted?: boolean
          last_name?: string | null
          last_synced_at?: string | null
          lead_type?: string | null
          name_needs_confirmation?: boolean
          notes?: string | null
          phone_e164?: string | null
          source_app: string
          source_id?: string | null
          stage_id?: string | null
          tags?: string[]
          temperature?: string | null
          unsubscribed_channels?: string[]
          updated_at?: string
          version?: number
          whatsapp_display_name?: string | null
        }
        Update: {
          assigned_to?: string | null
          consent_email?: boolean
          consent_sms?: boolean
          consent_whatsapp?: boolean
          contact_confidence?: string | null
          contact_source?: string | null
          contact_type?: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          full_name?: string
          id?: string
          is_deleted?: boolean
          last_name?: string | null
          last_synced_at?: string | null
          lead_type?: string | null
          name_needs_confirmation?: boolean
          notes?: string | null
          phone_e164?: string | null
          source_app?: string
          source_id?: string | null
          stage_id?: string | null
          tags?: string[]
          temperature?: string | null
          unsubscribed_channels?: string[]
          updated_at?: string
          version?: number
          whatsapp_display_name?: string | null
        }
        Relationships: []
      }
      income_streams: {
        Row: {
          created_at: string
          current_month_income: number
          deleted_at: string | null
          id: string
          label: string
          monthly_target: number
          notes: string | null
          stream_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_month_income?: number
          deleted_at?: string | null
          id?: string
          label?: string
          monthly_target?: number
          notes?: string | null
          stream_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_month_income?: number
          deleted_at?: string | null
          id?: string
          label?: string
          monthly_target?: number
          notes?: string | null
          stream_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      invest_alerts: {
        Row: {
          asset_type: string
          created_at: string
          deleted_at: string | null
          enabled: boolean
          id: string
          params: NonNullable<Json>
          rule_type: string
          symbol: string
          triggered_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          created_at?: string
          deleted_at?: string | null
          enabled?: boolean
          id?: string
          params?: NonNullable<Json>
          rule_type?: string
          symbol: string
          triggered_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          deleted_at?: string | null
          enabled?: boolean
          id?: string
          params?: NonNullable<Json>
          rule_type?: string
          symbol?: string
          triggered_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      invest_manual_holdings: {
        Row: {
          asset_type: string
          avg_cost: number | null
          created_at: string
          currency: string
          deleted_at: string | null
          id: string
          notes: string | null
          qty: number
          symbol: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          avg_cost?: number | null
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          notes?: string | null
          qty?: number
          symbol: string
          updated_at?: string
          user_id: string
        }
        Update: {
          asset_type?: string
          avg_cost?: number | null
          created_at?: string
          currency?: string
          deleted_at?: string | null
          id?: string
          notes?: string | null
          qty?: number
          symbol?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      invest_paper_trades: {
        Row: {
          asset_type: string
          calendar_checked: boolean
          created_at: string
          currency: string
          deleted_at: string | null
          direction: string | null
          entry_price: number | null
          exit_date: string | null
          exit_price: number | null
          id: string
          is_legacy: boolean
          lesson: string | null
          notes: string | null
          occurred_at: string
          pnl_zar: number | null
          position_size: number | null
          price_at_time: number
          qty: number
          r_multiple: number | null
          reason: string | null
          risk_amount_zar: number | null
          risk_percent: number | null
          rule_followed: boolean | null
          setup_name: string | null
          side: string
          status: string
          stop_loss: number | null
          symbol: string
          target_price: number | null
          timeframe: string | null
          tradingview_symbol: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          calendar_checked?: boolean
          created_at?: string
          currency?: string
          deleted_at?: string | null
          direction?: string | null
          entry_price?: number | null
          exit_date?: string | null
          exit_price?: number | null
          id?: string
          is_legacy?: boolean
          lesson?: string | null
          notes?: string | null
          occurred_at?: string
          pnl_zar?: number | null
          position_size?: number | null
          price_at_time?: number
          qty?: number
          r_multiple?: number | null
          reason?: string | null
          risk_amount_zar?: number | null
          risk_percent?: number | null
          rule_followed?: boolean | null
          setup_name?: string | null
          side?: string
          status?: string
          stop_loss?: number | null
          symbol: string
          target_price?: number | null
          timeframe?: string | null
          tradingview_symbol?: string | null
          user_id: string
        }
        Update: {
          asset_type?: string
          calendar_checked?: boolean
          created_at?: string
          currency?: string
          deleted_at?: string | null
          direction?: string | null
          entry_price?: number | null
          exit_date?: string | null
          exit_price?: number | null
          id?: string
          is_legacy?: boolean
          lesson?: string | null
          notes?: string | null
          occurred_at?: string
          pnl_zar?: number | null
          position_size?: number | null
          price_at_time?: number
          qty?: number
          r_multiple?: number | null
          reason?: string | null
          risk_amount_zar?: number | null
          risk_percent?: number | null
          rule_followed?: boolean | null
          setup_name?: string | null
          side?: string
          status?: string
          stop_loss?: number | null
          symbol?: string
          target_price?: number | null
          timeframe?: string | null
          tradingview_symbol?: string | null
          user_id?: string
        }
        Relationships: []
      }
      invest_watchlist_items: {
        Row: {
          asset_type: string
          created_at: string
          deleted_at: string | null
          id: string
          symbol: string
          tradingview_symbol: string | null
          user_id: string
          watchlist_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          symbol: string
          tradingview_symbol?: string | null
          user_id: string
          watchlist_id: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          symbol?: string
          tradingview_symbol?: string | null
          user_id?: string
          watchlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invest_watchlist_items_watchlist_id_fkey"
            columns: ["watchlist_id"]
            isOneToOne: false
            referencedRelation: "invest_watchlists"
            referencedColumns: ["id"]
          },
        ]
      }
      invest_watchlists: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      invites: {
        Row: {
          cohort: string | null
          created_at: string
          created_by: string
          expires_at: string | null
          id: string
          is_used: boolean
          label: string
          max_uses: number
          require_byok: boolean
          token: string
          used_at: string | null
          used_by: string | null
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          cohort?: string | null
          created_at?: string
          created_by: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          label?: string
          max_uses?: number
          require_byok?: boolean
          token?: string
          used_at?: string | null
          used_by?: string | null
          uses_count?: number
        }
        Update: {
          cohort?: string | null
          created_at?: string
          created_by?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          label?: string
          max_uses?: number
          require_byok?: boolean
          token?: string
          used_at?: string | null
          used_by?: string | null
          uses_count?: number
        }
        Relationships: []
      }
      kb_files: {
        Row: {
          created_at: string
          deleted_at: string | null
          file_size_bytes: number | null
          filename: string | null
          id: string
          provider: string
          provider_container_id: string
          provider_file_id: string
          status: string
          tags: Json | null
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          file_size_bytes?: number | null
          filename?: string | null
          id?: string
          provider: string
          provider_container_id: string
          provider_file_id: string
          status?: string
          tags?: Json | null
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          file_size_bytes?: number | null
          filename?: string | null
          id?: string
          provider?: string
          provider_container_id?: string
          provider_file_id?: string
          status?: string
          tags?: Json | null
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_files_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "kb_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_query_log: {
        Row: {
          created_at: string
          had_pii: boolean | null
          id: string
          pii_counts: Json | null
          provider: string
          query_redacted: string
          tokens_used: number | null
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          had_pii?: boolean | null
          id?: string
          pii_counts?: Json | null
          provider: string
          query_redacted: string
          tokens_used?: number | null
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          had_pii?: boolean | null
          id?: string
          pii_counts?: Json | null
          provider?: string
          query_redacted?: string
          tokens_used?: number | null
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_query_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "kb_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_workspaces: {
        Row: {
          created_at: string
          default_provider: string
          deleted_at: string | null
          id: string
          openai_vector_store_id: string | null
          updated_at: string
          user_id: string
          vertex_corpus_resource: string | null
          workspace_id: string
          workspace_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_provider?: string
          deleted_at?: string | null
          id?: string
          openai_vector_store_id?: string | null
          updated_at?: string
          user_id: string
          vertex_corpus_resource?: string | null
          workspace_id: string
          workspace_type?: string
        }
        Update: {
          created_at?: string
          default_provider?: string
          deleted_at?: string | null
          id?: string
          openai_vector_store_id?: string | null
          updated_at?: string
          user_id?: string
          vertex_corpus_resource?: string | null
          workspace_id?: string
          workspace_type?: string
        }
        Relationships: []
      }
      knowledge_chunks: {
        Row: {
          chunk_index: number
          content: string
          content_hash: string
          created_at: string
          doc_id: string
          id: string
          token_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chunk_index?: number
          content?: string
          content_hash?: string
          created_at?: string
          doc_id: string
          id?: string
          token_count?: number
          updated_at?: string
        }
        Update: {
          chunk_index?: number
          content?: string
          content_hash?: string
          created_at?: string
          doc_id?: string
          id?: string
          token_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_chunks_doc_id_fkey"
            columns: ["doc_id"]
            isOneToOne: false
            referencedRelation: "knowledge_docs"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_docs: {
        Row: {
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          external_id: string | null
          id: string
          project_id: string | null
          raw_text: string | null
          source_type: string
          source_url: string | null
          status: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          project_id?: string | null
          raw_text?: string | null
          source_type?: string
          source_url?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          project_id?: string | null
          raw_text?: string | null
          source_type?: string
          source_url?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_docs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_files: {
        Row: {
          bucket: string
          created_at: string
          doc_id: string
          filename: string
          id: string
          mime_type: string | null
          path: string
          project_id: string | null
          sha256: string | null
          size_bytes: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bucket?: string
          created_at?: string
          doc_id: string
          filename: string
          id?: string
          mime_type?: string | null
          path: string
          project_id?: string | null
          sha256?: string | null
          size_bytes?: number | null
          user_id: string
        }
        Update: {
          bucket?: string
          created_at?: string
          doc_id?: string
          filename?: string
          id?: string
          mime_type?: string | null
          path?: string
          project_id?: string | null
          sha256?: string | null
          size_bytes?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_files_doc_id_fkey"
            columns: ["doc_id"]
            isOneToOne: false
            referencedRelation: "knowledge_docs"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_inbox: {
        Row: {
          created_at: string
          email: string | null
          id: string
          lead_name: string | null
          phone: string | null
          raw_payload: Json | null
          reviewed_at: string | null
          reviewed_by: string | null
          source: string
          source_campaign: string | null
          status: string
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          lead_name?: string | null
          phone?: string | null
          raw_payload?: Json | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string
          source_campaign?: string | null
          status?: string
          tags?: string[]
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          lead_name?: string | null
          phone?: string | null
          raw_payload?: Json | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string
          source_campaign?: string | null
          status?: string
          tags?: string[]
        }
        Relationships: []
      }
      location_devices: {
        Row: {
          created_at: string
          display_name: string
          enabled: boolean
          id: string
          last_seen_at: string | null
          rate_count: number
          rate_window_start: string | null
          revoked_at: string | null
          source: string
          token_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          enabled?: boolean
          id?: string
          last_seen_at?: string | null
          rate_count?: number
          rate_window_start?: string | null
          revoked_at?: string | null
          source?: string
          token_hash: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          enabled?: boolean
          id?: string
          last_seen_at?: string | null
          rate_count?: number
          rate_window_start?: string | null
          revoked_at?: string | null
          source?: string
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      location_processing_runs: {
        Row: {
          algorithm_version: string
          error_summary: string | null
          finished_at: string | null
          id: string
          point_count: number
          started_at: string
          status: string
          trip_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          algorithm_version: string
          error_summary?: string | null
          finished_at?: string | null
          id?: string
          point_count?: number
          started_at?: string
          status?: string
          trip_id?: string | null
          user_id: string
        }
        Update: {
          algorithm_version?: string
          error_summary?: string | null
          finished_at?: string | null
          id?: string
          point_count?: number
          started_at?: string
          status?: string
          trip_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "location_processing_runs_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      location_settings: {
        Row: {
          auto_delete_enabled: boolean
          created_at: string
          raw_point_retention_days: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_delete_enabled?: boolean
          created_at?: string
          raw_point_retention_days?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_delete_enabled?: boolean
          created_at?: string
          raw_point_retention_days?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      market_news_cache: {
        Row: {
          created_at: string
          id: string
          published_at: string
          source: string | null
          summary: string | null
          tags: Json | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          published_at?: string
          source?: string | null
          summary?: string | null
          tags?: Json | null
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          published_at?: string
          source?: string | null
          summary?: string | null
          tags?: Json | null
          title?: string
        }
        Relationships: []
      }
      market_price_snapshots: {
        Row: {
          created_at: string
          currency: string | null
          id: string
          price: number
          snapshot_date: string
          symbol: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          id?: string
          price: number
          snapshot_date?: string
          symbol: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          id?: string
          price?: number
          snapshot_date?: string
          symbol?: string
        }
        Relationships: []
      }
      market_prices_cache: {
        Row: {
          asof: string
          asset_type: string
          change_1d: number | null
          change_7d: number | null
          currency: string
          id: string
          price: number
          symbol: string
        }
        ComputedFields: never
        Insert: {
          asof?: string
          asset_type?: string
          change_1d?: number | null
          change_7d?: number | null
          currency?: string
          id?: string
          price?: number
          symbol: string
        }
        Update: {
          asof?: string
          asset_type?: string
          change_1d?: number | null
          change_7d?: number | null
          currency?: string
          id?: string
          price?: number
          symbol?: string
        }
        Relationships: []
      }
      meetings: {
        Row: {
          attendees: Json | null
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          description: string | null
          end_time: string
          external_id: string | null
          id: string
          is_done: boolean
          location: string | null
          notes: string | null
          project_id: string | null
          start_time: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendees?: Json | null
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          end_time: string
          external_id?: string | null
          id?: string
          is_done?: boolean
          location?: string | null
          notes?: string | null
          project_id?: string | null
          start_time: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendees?: Json | null
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          end_time?: string
          external_id?: string | null
          id?: string
          is_done?: boolean
          location?: string | null
          notes?: string | null
          project_id?: string | null
          start_time?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meetings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_rules: {
        Row: {
          category: string
          created_at: string
          deleted_at: string | null
          id: string
          pattern: string
          priority: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          pattern: string
          priority?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          pattern?: string
          priority?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notes_daily: {
        Row: {
          content: string
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          external_id: string | null
          id: string
          links_json: NonNullable<Json>
          note_date: string
          structure_json: NonNullable<Json>
          structured_mode: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          links_json?: NonNullable<Json>
          note_date?: string
          structure_json?: NonNullable<Json>
          structured_mode?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          links_json?: NonNullable<Json>
          note_date?: string
          structure_json?: NonNullable<Json>
          structured_mode?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          message: string
          read_at: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          message: string
          read_at?: string | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          message?: string
          read_at?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          ai_generated: boolean
          created_at: string
          deleted_at: string | null
          difficulty: string
          estimated_value: number | null
          id: string
          notes: string | null
          status: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          created_at?: string
          deleted_at?: string | null
          difficulty?: string
          estimated_value?: number | null
          id?: string
          notes?: string | null
          status?: string
          title: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_generated?: boolean
          created_at?: string
          deleted_at?: string | null
          difficulty?: string
          estimated_value?: number | null
          id?: string
          notes?: string | null
          status?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      partner_briefing_preferences: {
        Row: {
          created_at: string
          delivery_channel: string
          id: string
          send_hour: number
          timezone: string
          updated_at: string
          user_id: string
          weekday: number
          weekly_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_channel?: string
          id?: string
          send_hour?: number
          timezone?: string
          updated_at?: string
          user_id: string
          weekday?: number
          weekly_enabled?: boolean
        }
        Update: {
          created_at?: string
          delivery_channel?: string
          id?: string
          send_hour?: number
          timezone?: string
          updated_at?: string
          user_id?: string
          weekday?: number
          weekly_enabled?: boolean
        }
        Relationships: []
      }
      personal_contacts: {
        Row: {
          branch: string | null
          business_name: string | null
          category: string
          created_at: string
          deleted_at: string | null
          email: string | null
          full_name: string
          google_account_id: string | null
          google_etag: string | null
          google_last_synced_at: string | null
          google_resource_name: string | null
          google_sync_error: string | null
          google_sync_status: string
          id: string
          linked_task_ids: string[]
          notes: string | null
          phones: string[]
          primary_phone_e164: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          branch?: string | null
          business_name?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          full_name: string
          google_account_id?: string | null
          google_etag?: string | null
          google_last_synced_at?: string | null
          google_resource_name?: string | null
          google_sync_error?: string | null
          google_sync_status?: string
          id?: string
          linked_task_ids?: string[]
          notes?: string | null
          phones?: string[]
          primary_phone_e164?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          branch?: string | null
          business_name?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          full_name?: string
          google_account_id?: string | null
          google_etag?: string | null
          google_last_synced_at?: string | null
          google_resource_name?: string | null
          google_sync_error?: string | null
          google_sync_status?: string
          id?: string
          linked_task_ids?: string[]
          notes?: string | null
          phones?: string[]
          primary_phone_e164?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      portfolio_partner_messages: {
        Row: {
          attachments_json: Json | null
          content: string
          context_tags_json: string[]
          created_at: string
          id: string
          retrieval_meta_json: Json | null
          role: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments_json?: Json | null
          content?: string
          context_tags_json?: string[]
          created_at?: string
          id?: string
          retrieval_meta_json?: Json | null
          role?: string
          thread_id: string
          user_id: string
        }
        Update: {
          attachments_json?: Json | null
          content?: string
          context_tags_json?: string[]
          created_at?: string
          id?: string
          retrieval_meta_json?: Json | null
          role?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portfolio_partner_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "portfolio_partner_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio_partner_threads: {
        Row: {
          archived: boolean
          created_at: string
          id: string
          last_message_at: string
          pinned: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          id?: string
          last_message_at?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          id?: string
          last_message_at?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_accomplishments: {
        Row: {
          category: string
          created_at: string
          details: string | null
          happened_at: string
          id: string
          link_url: string | null
          project_id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          details?: string | null
          happened_at?: string
          id?: string
          link_url?: string | null
          project_id: string
          title: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          details?: string | null
          happened_at?: string
          id?: string
          link_url?: string | null
          project_id?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_accomplishments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_documents: {
        Row: {
          created_at: string
          deleted_at: string | null
          doc_type: string
          expires_at: string | null
          id: string
          label: string
          project_id: string
          url: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          doc_type?: string
          expires_at?: string | null
          id?: string
          label?: string
          project_id: string
          url: string
          user_id: string
          version?: number
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          doc_type?: string
          expires_at?: string | null
          id?: string
          label?: string
          project_id?: string
          url?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_inbox_items: {
        Row: {
          body: string | null
          created_at: string
          deleted_at: string | null
          id: string
          project_id: string
          source_context_id: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          project_id: string
          source_context_id?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          project_id?: string
          source_context_id?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_inbox_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_inbox_items_source_context_id_fkey"
            columns: ["source_context_id"]
            isOneToOne: false
            referencedRelation: "source_context"
            referencedColumns: ["id"]
          },
        ]
      }
      project_links: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          label: string
          project_id: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          label?: string
          project_id: string
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          label?: string
          project_id?: string
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_milestones: {
        Row: {
          created_at: string
          deleted_at: string | null
          due_date: string | null
          evidence_url: string | null
          id: string
          project_id: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          due_date?: string | null
          evidence_url?: string | null
          id?: string
          project_id: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          due_date?: string | null
          evidence_url?: string | null
          id?: string
          project_id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_notes: {
        Row: {
          content: string
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          external_id: string | null
          id: string
          note_date: string
          project_id: string
          structured_json: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          note_date?: string
          project_id: string
          structured_json?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          external_id?: string | null
          id?: string
          note_date?: string
          project_id?: string
          structured_json?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_partner_memory: {
        Row: {
          auto_update_enabled: boolean
          business_model: string | null
          created_at: string
          id: string
          key_assumptions: Json | null
          key_risks: Json | null
          last_partner_summary: string | null
          north_star: string | null
          primary_constraint: string | null
          project_id: string
          stage: string
          target_customer: string | null
          updated_at: string
          user_id: string
          weekly_focus: string | null
        }
        ComputedFields: never
        Insert: {
          auto_update_enabled?: boolean
          business_model?: string | null
          created_at?: string
          id?: string
          key_assumptions?: Json | null
          key_risks?: Json | null
          last_partner_summary?: string | null
          north_star?: string | null
          primary_constraint?: string | null
          project_id: string
          stage?: string
          target_customer?: string | null
          updated_at?: string
          user_id: string
          weekly_focus?: string | null
        }
        Update: {
          auto_update_enabled?: boolean
          business_model?: string | null
          created_at?: string
          id?: string
          key_assumptions?: Json | null
          key_risks?: Json | null
          last_partner_summary?: string | null
          north_star?: string | null
          primary_constraint?: string | null
          project_id?: string
          stage?: string
          target_customer?: string | null
          updated_at?: string
          user_id?: string
          weekly_focus?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_partner_memory_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_partner_score_history: {
        Row: {
          captured_at: string
          id: string
          momentum_score: number
          project_id: string
          risk_level: string
          sell_readiness_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          id?: string
          momentum_score?: number
          project_id: string
          risk_level?: string
          sell_readiness_score?: number
          user_id: string
        }
        Update: {
          captured_at?: string
          id?: string
          momentum_score?: number
          project_id?: string
          risk_level?: string
          sell_readiness_score?: number
          user_id?: string
        }
        Relationships: []
      }
      project_partner_scores: {
        Row: {
          id: string
          last_audit_at: string | null
          last_brief_at: string | null
          momentum_score: number | null
          project_id: string
          risk_level: string | null
          sell_readiness_score: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_audit_at?: string | null
          last_brief_at?: string | null
          momentum_score?: number | null
          project_id: string
          risk_level?: string | null
          sell_readiness_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          last_audit_at?: string | null
          last_brief_at?: string | null
          momentum_score?: number | null
          project_id?: string
          risk_level?: string | null
          sell_readiness_score?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_partner_scores_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          blocked_by: string | null
          blocked_reason: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          health: string
          id: string
          is_blocked: boolean
          is_pinned: boolean
          name: string
          progress_manual: number
          progress_mode: string
          solution_type: string
          status: string
          tags: string[] | null
          unblock_eta: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_by?: string | null
          blocked_reason?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          health?: string
          id?: string
          is_blocked?: boolean
          is_pinned?: boolean
          name: string
          progress_manual?: number
          progress_mode?: string
          solution_type?: string
          status?: string
          tags?: string[] | null
          unblock_eta?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          blocked_by?: string | null
          blocked_reason?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          health?: string
          id?: string
          is_blocked?: boolean
          is_pinned?: boolean
          name?: string
          progress_manual?: number
          progress_mode?: string
          solution_type?: string
          status?: string
          tags?: string[] | null
          unblock_eta?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reminders: {
        Row: {
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          description: string | null
          external_id: string | null
          id: string
          is_done: boolean
          project_id: string | null
          reminder_time: string
          task_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          external_id?: string | null
          id?: string
          is_done?: boolean
          project_id?: string | null
          reminder_time: string
          task_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          external_id?: string | null
          id?: string
          is_done?: boolean
          project_id?: string | null
          reminder_time?: string
          task_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reminders_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      role_revocation_log: {
        Row: {
          created_at: string
          id: string
          jwt_subject: string | null
          prev_active_since: string | null
          reason_text: string
          revoked_at: string
          revoker_user_id: string
          target_role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          jwt_subject?: string | null
          prev_active_since?: string | null
          reason_text: string
          revoked_at?: string
          revoker_user_id: string
          target_role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          jwt_subject?: string | null
          prev_active_since?: string | null
          reason_text?: string
          revoked_at?: string
          revoker_user_id?: string
          target_role?: Database["public"]["Enums"]["app_role"]
          target_user_id?: string
        }
        Relationships: []
      }
      shopping_items: {
        Row: {
          actual_cost: number | null
          category: string
          created_at: string
          deleted_at: string | null
          finance_entry_id: string | null
          id: string
          is_done: boolean
          is_recurring: boolean
          justification: string | null
          name: string
          need_vs_want: string | null
          notes: string | null
          purchased_at: string | null
          quantity: number
          spend_type: string
          trusted_source_id: string | null
          unit_cost_estimate: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          finance_entry_id?: string | null
          id?: string
          is_done?: boolean
          is_recurring?: boolean
          justification?: string | null
          name: string
          need_vs_want?: string | null
          notes?: string | null
          purchased_at?: string | null
          quantity?: number
          spend_type?: string
          trusted_source_id?: string | null
          unit_cost_estimate?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          actual_cost?: number | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          finance_entry_id?: string | null
          id?: string
          is_done?: boolean
          is_recurring?: boolean
          justification?: string | null
          name?: string
          need_vs_want?: string | null
          notes?: string | null
          purchased_at?: string | null
          quantity?: number
          spend_type?: string
          trusted_source_id?: string | null
          unit_cost_estimate?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopping_items_finance_entry_id_fkey"
            columns: ["finance_entry_id"]
            isOneToOne: false
            referencedRelation: "finance_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopping_items_trusted_source_id_fkey"
            columns: ["trusted_source_id"]
            isOneToOne: false
            referencedRelation: "trusted_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      source_context: {
        Row: {
          captured_at: string
          created_at: string
          dedupe_key: string
          domain: string | null
          id: string
          metadata_json: NonNullable<Json>
          snippet_text: string | null
          source_title: string | null
          source_type: string
          source_url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          created_at?: string
          dedupe_key: string
          domain?: string | null
          id?: string
          metadata_json?: NonNullable<Json>
          snippet_text?: string | null
          source_title?: string | null
          source_type?: string
          source_url: string
          user_id: string
        }
        Update: {
          captured_at?: string
          created_at?: string
          dedupe_key?: string
          domain?: string | null
          id?: string
          metadata_json?: NonNullable<Json>
          snippet_text?: string | null
          source_title?: string | null
          source_type?: string
          source_url?: string
          user_id?: string
        }
        Relationships: []
      }
      suite_maytapi_cooldowns: {
        Row: {
          cooldown_seconds: number
          created_at: string
          event_class: string
          notes: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cooldown_seconds: number
          created_at?: string
          event_class: string
          notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cooldown_seconds?: number
          created_at?: string
          event_class?: string
          notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      suite_maytapi_dnc: {
        Row: {
          channel: string
          cleared_at: string | null
          created_at: string
          metadata: NonNullable<Json>
          phone_hash: string
          phone_last4: string
          reason: string
          recorded_at: string
          source_spoke: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          cleared_at?: string | null
          created_at?: string
          metadata?: NonNullable<Json>
          phone_hash: string
          phone_last4: string
          reason: string
          recorded_at?: string
          source_spoke: string
          updated_at?: string
        }
        Update: {
          channel?: string
          cleared_at?: string | null
          created_at?: string
          metadata?: NonNullable<Json>
          phone_hash?: string
          phone_last4?: string
          reason?: string
          recorded_at?: string
          source_spoke?: string
          updated_at?: string
        }
        Relationships: []
      }
      suite_maytapi_events: {
        Row: {
          campaign_type: string | null
          channel: string
          created_at: string
          delivered_at: string | null
          direction: string
          failed_at: string | null
          fanout_decided_at: string | null
          fanout_email_send_id: string | null
          fanout_reason: string | null
          fanout_state: string
          id: string
          maytapi_message_id: string | null
          metadata: NonNullable<Json>
          phone_hash: string
          phone_last4: string
          read_at: string | null
          sent_at: string
          spoke_app_key: string
          spoke_event_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_type?: string | null
          channel?: string
          created_at?: string
          delivered_at?: string | null
          direction: string
          failed_at?: string | null
          fanout_decided_at?: string | null
          fanout_email_send_id?: string | null
          fanout_reason?: string | null
          fanout_state?: string
          id?: string
          maytapi_message_id?: string | null
          metadata?: NonNullable<Json>
          phone_hash: string
          phone_last4: string
          read_at?: string | null
          sent_at?: string
          spoke_app_key: string
          spoke_event_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_type?: string | null
          channel?: string
          created_at?: string
          delivered_at?: string | null
          direction?: string
          failed_at?: string | null
          fanout_decided_at?: string | null
          fanout_email_send_id?: string | null
          fanout_reason?: string | null
          fanout_state?: string
          id?: string
          maytapi_message_id?: string | null
          metadata?: NonNullable<Json>
          phone_hash?: string
          phone_last4?: string
          read_at?: string | null
          sent_at?: string
          spoke_app_key?: string
          spoke_event_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      suite_maytapi_fanout_policy: {
        Row: {
          campaign_type: string
          created_at: string
          delay_minutes: number
          email_spoke_app_key: string
          enabled: boolean
          notes: string | null
          suppress_if: NonNullable<Json>
          template_hint: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_type: string
          created_at?: string
          delay_minutes?: number
          email_spoke_app_key: string
          enabled?: boolean
          notes?: string | null
          suppress_if?: NonNullable<Json>
          template_hint?: string | null
          updated_at?: string
        }
        Update: {
          campaign_type?: string
          created_at?: string
          delay_minutes?: number
          email_spoke_app_key?: string
          enabled?: boolean
          notes?: string | null
          suppress_if?: NonNullable<Json>
          template_hint?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      suite_maytapi_quota: {
        Row: {
          channel: string
          created_at: string
          daily_limit: number
          enabled: boolean
          freeze_reason: string | null
          freeze_until: string | null
          member_app_keys: string[]
          notes: string | null
          scope_key: string
          updated_at: string
          window_hours: number
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          daily_limit: number
          enabled?: boolean
          freeze_reason?: string | null
          freeze_until?: string | null
          member_app_keys: string[]
          notes?: string | null
          scope_key: string
          updated_at?: string
          window_hours?: number
        }
        Update: {
          channel?: string
          created_at?: string
          daily_limit?: number
          enabled?: boolean
          freeze_reason?: string | null
          freeze_until?: string | null
          member_app_keys?: string[]
          notes?: string | null
          scope_key?: string
          updated_at?: string
          window_hours?: number
        }
        Relationships: []
      }
      tags: {
        Row: {
          color: string | null
          created_at: string
          deleted_at: string | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          dedupe_key: string | null
          deleted_at: string | null
          description: string | null
          due_date: string | null
          estimated_minutes: number | null
          external_id: string | null
          id: string
          last_touched_at: string
          note_id: string | null
          order_index: number
          priority: string
          project_id: string | null
          source: string | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          external_id?: string | null
          id?: string
          last_touched_at?: string
          note_id?: string | null
          order_index?: number
          priority?: string
          project_id?: string | null
          source?: string | null
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          external_id?: string | null
          id?: string
          last_touched_at?: string
          note_id?: string | null
          order_index?: number
          priority?: string
          project_id?: string | null
          source?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_compliance_items: {
        Row: {
          created_at: string
          deleted_at: string | null
          doc_id: string | null
          expires_at: string | null
          id: string
          item_name: string
          required: boolean
          status: string
          tender_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          doc_id?: string | null
          expires_at?: string | null
          id?: string
          item_name: string
          required?: boolean
          status?: string
          tender_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          doc_id?: string | null
          expires_at?: string | null
          id?: string
          item_name?: string
          required?: boolean
          status?: string
          tender_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_compliance_items_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_pricing: {
        Row: {
          assumptions_json: NonNullable<Json>
          cashflow_impact_json: NonNullable<Json>
          created_at: string
          deleted_at: string | null
          id: string
          margin_pct: number | null
          pricing_csv_url: string | null
          tender_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assumptions_json?: NonNullable<Json>
          cashflow_impact_json?: NonNullable<Json>
          created_at?: string
          deleted_at?: string | null
          id?: string
          margin_pct?: number | null
          pricing_csv_url?: string | null
          tender_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assumptions_json?: NonNullable<Json>
          cashflow_impact_json?: NonNullable<Json>
          created_at?: string
          deleted_at?: string | null
          id?: string
          margin_pct?: number | null
          pricing_csv_url?: string | null
          tender_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_pricing_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_proposals: {
        Row: {
          created_at: string
          deleted_at: string | null
          exec_summary: string
          experience: string
          id: string
          methodology: string
          qa_plan: string
          risk_mitigation: string
          team: string
          tender_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          exec_summary?: string
          experience?: string
          id?: string
          methodology?: string
          qa_plan?: string
          risk_mitigation?: string
          team?: string
          tender_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          exec_summary?: string
          experience?: string
          id?: string
          methodology?: string
          qa_plan?: string
          risk_mitigation?: string
          team?: string
          tender_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_proposals_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_requirements: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          mandatory: boolean
          requirement: string
          source_section: string | null
          status: string
          tender_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          mandatory?: boolean
          requirement: string
          source_section?: string | null
          status?: string
          tender_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          mandatory?: boolean
          requirement?: string
          source_section?: string | null
          status?: string
          tender_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_requirements_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_submissions: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          method: string
          proof_url: string | null
          submitted_at: string
          tender_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          method?: string
          proof_url?: string | null
          submitted_at?: string
          tender_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          method?: string
          proof_url?: string | null
          submitted_at?: string
          tender_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_submissions_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tenders: {
        Row: {
          briefing_required: boolean
          closing_at: string | null
          contact: string | null
          created_at: string
          deleted_at: string | null
          entity: string
          id: string
          project_id: string
          ref_no: string
          status: string
          submission_method: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          briefing_required?: boolean
          closing_at?: string | null
          contact?: string | null
          created_at?: string
          deleted_at?: string | null
          entity?: string
          id?: string
          project_id: string
          ref_no?: string
          status?: string
          submission_method?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          briefing_required?: boolean
          closing_at?: string | null
          contact?: string | null
          created_at?: string
          deleted_at?: string | null
          entity?: string
          id?: string
          project_id?: string
          ref_no?: string
          status?: string
          submission_method?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      trading_course_progress: {
        Row: {
          id: string
          lesson_no: number
          notes: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          lesson_no: number
          notes?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          lesson_no?: number
          notes?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trading_key_levels: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          level_type: string
          note: string | null
          source: string
          timeframe: string | null
          user_id: string
          verified: boolean
          watchlist_item_id: string
          zone_high: number
          zone_low: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          level_type: string
          note?: string | null
          source?: string
          timeframe?: string | null
          user_id: string
          verified?: boolean
          watchlist_item_id: string
          zone_high: number
          zone_low: number
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          level_type?: string
          note?: string | null
          source?: string
          timeframe?: string | null
          user_id?: string
          verified?: boolean
          watchlist_item_id?: string
          zone_high?: number
          zone_low?: number
        }
        Relationships: [
          {
            foreignKeyName: "trading_key_levels_watchlist_item_id_fkey"
            columns: ["watchlist_item_id"]
            isOneToOne: false
            referencedRelation: "invest_watchlist_items"
            referencedColumns: ["id"]
          },
        ]
      }
      trading_plan_versions: {
        Row: {
          created_at: string
          id: string
          plan_id: string
          snapshot: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          plan_id: string
          snapshot: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          plan_id?: string
          snapshot?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trading_plan_versions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "trading_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      trading_plans: {
        Row: {
          created_at: string
          daily_routine: string | null
          deleted_at: string | null
          entry_rules: string | null
          id: string
          markets: string | null
          no_trade_rules: string | null
          risk_rules: string | null
          stop_rules: string | null
          target_rules: string | null
          timeframes: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_routine?: string | null
          deleted_at?: string | null
          entry_rules?: string | null
          id?: string
          markets?: string | null
          no_trade_rules?: string | null
          risk_rules?: string | null
          stop_rules?: string | null
          target_rules?: string | null
          timeframes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_routine?: string | null
          deleted_at?: string | null
          entry_rules?: string | null
          id?: string
          markets?: string | null
          no_trade_rules?: string | null
          risk_rules?: string | null
          stop_rules?: string | null
          target_rules?: string | null
          timeframes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trading_settings: {
        Row: {
          course_video_url: string | null
          created_at: string
          id: string
          learning_mode: boolean
          mentor_reviewed: boolean
          paper_account_balance_zar: number
          risk_percent: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_video_url?: string | null
          created_at?: string
          id?: string
          learning_mode?: boolean
          mentor_reviewed?: boolean
          paper_account_balance_zar?: number
          risk_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          course_video_url?: string | null
          created_at?: string
          id?: string
          learning_mode?: boolean
          mentor_reviewed?: boolean
          paper_account_balance_zar?: number
          risk_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_expense_stop_links: {
        Row: {
          created_at: string
          trip_expense_id: string
          trip_stop_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          trip_expense_id: string
          trip_stop_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          trip_expense_id?: string
          trip_stop_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_expense_stop_links_trip_expense_id_fkey"
            columns: ["trip_expense_id"]
            isOneToOne: false
            referencedRelation: "trip_expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_expense_stop_links_trip_stop_id_fkey"
            columns: ["trip_stop_id"]
            isOneToOne: false
            referencedRelation: "trip_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_expenses: {
        Row: {
          amount: number
          created_at: string
          deleted_at: string | null
          expense_date: string
          finance_entry_id: string | null
          id: string
          label: string
          trip_id: string
          trusted_source_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          deleted_at?: string | null
          expense_date?: string
          finance_entry_id?: string | null
          id?: string
          label: string
          trip_id: string
          trusted_source_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          deleted_at?: string | null
          expense_date?: string
          finance_entry_id?: string | null
          id?: string
          label?: string
          trip_id?: string
          trusted_source_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_expenses_finance_entry_id_fkey"
            columns: ["finance_entry_id"]
            isOneToOne: false
            referencedRelation: "finance_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_expenses_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_expenses_trusted_source_id_fkey"
            columns: ["trusted_source_id"]
            isOneToOne: false
            referencedRelation: "trusted_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_legs: {
        Row: {
          actual_seconds: number | null
          comparison_basis: string
          confidence: number
          coverage_ratio: number | null
          created_at: string
          delay_seconds: number | null
          detection_version: string
          ended_at: string | null
          expected_distance_km: number | null
          expected_seconds: number | null
          from_stop_id: string | null
          id: string
          missing_intervals: NonNullable<Json>
          observed_distance_km: number | null
          routing_provider: string | null
          routing_requested_at: string | null
          seq: number
          started_at: string | null
          to_stop_id: string | null
          travel_mode: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_seconds?: number | null
          comparison_basis?: string
          confidence?: number
          coverage_ratio?: number | null
          created_at?: string
          delay_seconds?: number | null
          detection_version: string
          ended_at?: string | null
          expected_distance_km?: number | null
          expected_seconds?: number | null
          from_stop_id?: string | null
          id?: string
          missing_intervals?: NonNullable<Json>
          observed_distance_km?: number | null
          routing_provider?: string | null
          routing_requested_at?: string | null
          seq?: number
          started_at?: string | null
          to_stop_id?: string | null
          travel_mode?: string
          trip_id: string
          user_id: string
        }
        Update: {
          actual_seconds?: number | null
          comparison_basis?: string
          confidence?: number
          coverage_ratio?: number | null
          created_at?: string
          delay_seconds?: number | null
          detection_version?: string
          ended_at?: string | null
          expected_distance_km?: number | null
          expected_seconds?: number | null
          from_stop_id?: string | null
          id?: string
          missing_intervals?: NonNullable<Json>
          observed_distance_km?: number | null
          routing_provider?: string | null
          routing_requested_at?: string | null
          seq?: number
          started_at?: string | null
          to_stop_id?: string | null
          travel_mode?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_legs_from_stop_id_fkey"
            columns: ["from_stop_id"]
            isOneToOne: false
            referencedRelation: "trip_stops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_legs_to_stop_id_fkey"
            columns: ["to_stop_id"]
            isOneToOne: false
            referencedRelation: "trip_stops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_legs_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_location_points: {
        Row: {
          accuracy_m: number | null
          altitude_m: number | null
          created_at: string
          dedupe_fingerprint: string
          device_id: string
          heading_deg: number | null
          id: string
          latitude: number
          longitude: number
          payload_version: string | null
          quality_status: string
          received_at: string
          recorded_at: string
          source: string
          source_event_id: string | null
          speed_kmh: number | null
          trip_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          altitude_m?: number | null
          created_at?: string
          dedupe_fingerprint: string
          device_id: string
          heading_deg?: number | null
          id?: string
          latitude: number
          longitude: number
          payload_version?: string | null
          quality_status?: string
          received_at?: string
          recorded_at: string
          source?: string
          source_event_id?: string | null
          speed_kmh?: number | null
          trip_id?: string | null
          user_id: string
        }
        Update: {
          accuracy_m?: number | null
          altitude_m?: number | null
          created_at?: string
          dedupe_fingerprint?: string
          device_id?: string
          heading_deg?: number | null
          id?: string
          latitude?: number
          longitude?: number
          payload_version?: string | null
          quality_status?: string
          received_at?: string
          recorded_at?: string
          source?: string
          source_event_id?: string | null
          speed_kmh?: number | null
          trip_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_location_points_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "location_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_location_points_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_stops: {
        Row: {
          arrival_at: string
          arrival_uncertainty_seconds: number
          centroid_lat: number
          centroid_lon: number
          confidence: number
          created_at: string
          departure_at: string | null
          departure_uncertainty_seconds: number
          detection_version: string
          dwell_seconds: number | null
          id: string
          label_override: string | null
          mean_accuracy_m: number | null
          place_name: string | null
          place_provider: string | null
          place_provider_id: string | null
          point_count: number
          radius_m: number | null
          seq: number
          trip_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arrival_at: string
          arrival_uncertainty_seconds?: number
          centroid_lat: number
          centroid_lon: number
          confidence?: number
          created_at?: string
          departure_at?: string | null
          departure_uncertainty_seconds?: number
          detection_version: string
          dwell_seconds?: number | null
          id?: string
          label_override?: string | null
          mean_accuracy_m?: number | null
          place_name?: string | null
          place_provider?: string | null
          place_provider_id?: string | null
          point_count?: number
          radius_m?: number | null
          seq?: number
          trip_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          arrival_at?: string
          arrival_uncertainty_seconds?: number
          centroid_lat?: number
          centroid_lon?: number
          confidence?: number
          created_at?: string
          departure_at?: string | null
          departure_uncertainty_seconds?: number
          detection_version?: string
          dwell_seconds?: number | null
          id?: string
          label_override?: string | null
          mean_accuracy_m?: number | null
          place_name?: string | null
          place_provider?: string | null
          place_provider_id?: string | null
          point_count?: number
          radius_m?: number | null
          seq?: number
          trip_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_stops_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_tracking_sessions: {
        Row: {
          actual_ended_at: string | null
          actual_started_at: string
          created_at: string
          device_id: string
          id: string
          status: string
          trip_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_ended_at?: string | null
          actual_started_at?: string
          created_at?: string
          device_id: string
          id?: string
          status?: string
          trip_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          actual_ended_at?: string | null
          actual_started_at?: string
          created_at?: string
          device_id?: string
          id?: string
          status?: string
          trip_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_tracking_sessions_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "location_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_tracking_sessions_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          budgeted_amount: number | null
          created_at: string
          deleted_at: string | null
          destination: string
          end_date: string
          id: string
          justification: string | null
          need_vs_want: string | null
          notes: string | null
          spend_type: string
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          budgeted_amount?: number | null
          created_at?: string
          deleted_at?: string | null
          destination: string
          end_date: string
          id?: string
          justification?: string | null
          need_vs_want?: string | null
          notes?: string | null
          spend_type?: string
          start_date: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          budgeted_amount?: number | null
          created_at?: string
          deleted_at?: string | null
          destination?: string
          end_date?: string
          id?: string
          justification?: string | null
          need_vs_want?: string | null
          notes?: string | null
          spend_type?: string
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trusted_sources: {
        Row: {
          category: string
          created_at: string
          deleted_at: string | null
          id: string
          is_preferred: boolean
          name: string
          notes: string | null
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_preferred?: boolean
          name: string
          notes?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_preferred?: boolean
          name?: string
          notes?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_activity: {
        Row: {
          action: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      user_ai_keys: {
        Row: {
          created_at: string
          gemini_key_encrypted: string | null
          gemini_key_last4: string | null
          id: string
          openai_key_encrypted: string | null
          openai_key_last4: string | null
          updated_at: string
          use_own_keys: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gemini_key_encrypted?: string | null
          gemini_key_last4?: string | null
          id?: string
          openai_key_encrypted?: string | null
          openai_key_last4?: string | null
          updated_at?: string
          use_own_keys?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          gemini_key_encrypted?: string | null
          gemini_key_last4?: string | null
          id?: string
          openai_key_encrypted?: string | null
          openai_key_last4?: string | null
          updated_at?: string
          use_own_keys?: boolean
          user_id?: string
        }
        Relationships: []
      }
      user_allowed_domains: {
        Row: {
          created_at: string
          domain: string
          enabled: boolean
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain: string
          enabled?: boolean
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          domain?: string
          enabled?: boolean
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          preference_key: string
          preference_value: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          preference_key: string
          preference_value?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          preference_key?: string
          preference_value?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verified_sources: {
        Row: {
          created_at: string
          deleted_at: string | null
          fetched_at: string | null
          id: string
          source_url: string | null
          title: string | null
          type: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          fetched_at?: string | null
          id?: string
          source_url?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          fetched_at?: string | null
          id?: string
          source_url?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "verified_sources_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "kb_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_diary_entries: {
        Row: {
          content: string
          created_at: string
          deleted_at: string | null
          extracted_intents: Json | null
          id: string
          is_pinned: boolean
          linked_project_ids: string[] | null
          mood: string | null
          source_type: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          extracted_intents?: Json | null
          id?: string
          is_pinned?: boolean
          linked_project_ids?: string[] | null
          mood?: string | null
          source_type?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          extracted_intents?: Json | null
          id?: string
          is_pinned?: boolean
          linked_project_ids?: string[] | null
          mood?: string | null
          source_type?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vos_app_registry: {
        Row: {
          app_key: string
          app_status: string
          created_at: string
          display_name: string
          id: string
          inbox_allowed_events: string[]
          inbox_only_allowed: boolean
          notes: string | null
          owner_scope: string
          public_key_ref: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          app_status?: string
          created_at?: string
          display_name: string
          id?: string
          inbox_allowed_events?: string[]
          inbox_only_allowed?: boolean
          notes?: string | null
          owner_scope: string
          public_key_ref?: string | null
          role: string
          updated_at?: string
        }
        Update: {
          app_key?: string
          app_status?: string
          created_at?: string
          display_name?: string
          id?: string
          inbox_allowed_events?: string[]
          inbox_only_allowed?: boolean
          notes?: string | null
          owner_scope?: string
          public_key_ref?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      vos_approval_requests: {
        Row: {
          app_id: string
          approval_does_not_execute: boolean
          approval_status: string
          approval_summary: string
          approval_title: string
          approval_type: string
          approver_jwt_subject: string | null
          approver_role_at_time: string | null
          created_at: string
          dedupe_key: string
          dispatch_blocked: boolean
          event_name: string | null
          execution_blocked: boolean
          expires_at: string
          id: string
          invalidated_by_revocation: boolean
          last_modified_at: string | null
          last_modified_by: string | null
          rejection_reason: string | null
          requested_by_system: string
          requested_by_user: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          safety_blocked: boolean
          second_approver_jwt_subject: string | null
          second_approver_role_at_time: string | null
          second_reviewed_at: string | null
          second_reviewed_by: string | null
          source_chain_hash_at_approval: string | null
          source_dry_run_id: string | null
          source_proposal_id: string | null
          would_execute: boolean
        }
        ComputedFields: never
        Insert: {
          app_id: string
          approval_does_not_execute?: boolean
          approval_status?: string
          approval_summary: string
          approval_title: string
          approval_type: string
          approver_jwt_subject?: string | null
          approver_role_at_time?: string | null
          created_at?: string
          dedupe_key: string
          dispatch_blocked?: boolean
          event_name?: string | null
          execution_blocked?: boolean
          expires_at?: string
          id?: string
          invalidated_by_revocation?: boolean
          last_modified_at?: string | null
          last_modified_by?: string | null
          rejection_reason?: string | null
          requested_by_system: string
          requested_by_user?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          safety_blocked?: boolean
          second_approver_jwt_subject?: string | null
          second_approver_role_at_time?: string | null
          second_reviewed_at?: string | null
          second_reviewed_by?: string | null
          source_chain_hash_at_approval?: string | null
          source_dry_run_id?: string | null
          source_proposal_id?: string | null
          would_execute?: boolean
        }
        Update: {
          app_id?: string
          approval_does_not_execute?: boolean
          approval_status?: string
          approval_summary?: string
          approval_title?: string
          approval_type?: string
          approver_jwt_subject?: string | null
          approver_role_at_time?: string | null
          created_at?: string
          dedupe_key?: string
          dispatch_blocked?: boolean
          event_name?: string | null
          execution_blocked?: boolean
          expires_at?: string
          id?: string
          invalidated_by_revocation?: boolean
          last_modified_at?: string | null
          last_modified_by?: string | null
          rejection_reason?: string | null
          requested_by_system?: string
          requested_by_user?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          safety_blocked?: boolean
          second_approver_jwt_subject?: string | null
          second_approver_role_at_time?: string | null
          second_reviewed_at?: string | null
          second_reviewed_by?: string | null
          source_chain_hash_at_approval?: string | null
          source_dry_run_id?: string | null
          source_proposal_id?: string | null
          would_execute?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "vos_approval_requests_source_dry_run_id_fkey"
            columns: ["source_dry_run_id"]
            isOneToOne: false
            referencedRelation: "vos_dry_run_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vos_approval_requests_source_proposal_id_fkey"
            columns: ["source_proposal_id"]
            isOneToOne: false
            referencedRelation: "vos_proposal_queue"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_approval_type_policies: {
        Row: {
          active: boolean
          approval_type: string
          created_at: string
          first_role: Database["public"]["Enums"]["app_role"]
          notes: string | null
          require_active_second: boolean
          second_role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          approval_type: string
          created_at?: string
          first_role: Database["public"]["Enums"]["app_role"]
          notes?: string | null
          require_active_second?: boolean
          second_role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          active?: boolean
          approval_type?: string
          created_at?: string
          first_role?: Database["public"]["Enums"]["app_role"]
          notes?: string | null
          require_active_second?: boolean
          second_role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      vos_crm_internal_notes: {
        Row: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          author_user_id: string
          automation_safe: boolean
          axis_a_snapshot: string
          axis_b_snapshot: string
          bulk_action: boolean
          contact_ref_id: string | null
          contact_ref_type: string
          corrects_note_id: string | null
          created_at: string
          customer_visible: boolean
          dedupe_key: string
          external_write_performed: boolean
          id: string
          note_body: string
          note_kind: string
          note_status: string
          redaction_summary: NonNullable<Json>
          source_approval_request_id: string
          source_integration_draft_id: string
          source_manual_action_id: string
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          author_user_id: string
          automation_safe?: boolean
          axis_a_snapshot?: string
          axis_b_snapshot?: string
          bulk_action?: boolean
          contact_ref_id?: string | null
          contact_ref_type?: string
          corrects_note_id?: string | null
          created_at?: string
          customer_visible?: boolean
          dedupe_key: string
          external_write_performed?: boolean
          id?: string
          note_body: string
          note_kind?: string
          note_status?: string
          redaction_summary?: NonNullable<Json>
          source_approval_request_id: string
          source_integration_draft_id: string
          source_manual_action_id: string
          tags?: string[]
        }
        Update: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          author_user_id?: string
          automation_safe?: boolean
          axis_a_snapshot?: string
          axis_b_snapshot?: string
          bulk_action?: boolean
          contact_ref_id?: string | null
          contact_ref_type?: string
          corrects_note_id?: string | null
          created_at?: string
          customer_visible?: boolean
          dedupe_key?: string
          external_write_performed?: boolean
          id?: string
          note_body?: string
          note_kind?: string
          note_status?: string
          redaction_summary?: NonNullable<Json>
          source_approval_request_id?: string
          source_integration_draft_id?: string
          source_manual_action_id?: string
          tags?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "vos_crm_internal_notes_corrects_note_id_fkey"
            columns: ["corrects_note_id"]
            isOneToOne: false
            referencedRelation: "vos_crm_internal_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vos_crm_internal_notes_source_approval_request_id_fkey"
            columns: ["source_approval_request_id"]
            isOneToOne: false
            referencedRelation: "vos_approval_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vos_crm_internal_notes_source_integration_draft_id_fkey"
            columns: ["source_integration_draft_id"]
            isOneToOne: false
            referencedRelation: "vos_integration_action_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vos_crm_internal_notes_source_manual_action_id_fkey"
            columns: ["source_manual_action_id"]
            isOneToOne: false
            referencedRelation: "vos_manual_action_log"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_decision_log: {
        Row: {
          created_at: string
          decided_by: string
          decision: string
          detail: NonNullable<Json>
          id: string
          inbox_id: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_by?: string
          decision: string
          detail?: NonNullable<Json>
          id?: string
          inbox_id?: string | null
          reason?: string | null
        }
        Update: {
          created_at?: string
          decided_by?: string
          decision?: string
          detail?: NonNullable<Json>
          id?: string
          inbox_id?: string | null
          reason?: string | null
        }
        Relationships: []
      }
      vos_dry_run_actions: {
        Row: {
          app_id: string
          created_at: string
          created_by_system: string
          dedupe_key: string
          dispatch_blocked: boolean
          dry_run_status: string
          dry_run_summary: string
          dry_run_title: string
          dry_run_type: string
          event_name: string | null
          execution_blocked: boolean
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          safety_blocked: boolean
          simulated_payload_redacted: NonNullable<Json>
          simulated_target: string
          source_proposal_id: string
          would_execute: boolean
        }
        ComputedFields: never
        Insert: {
          app_id: string
          created_at?: string
          created_by_system?: string
          dedupe_key: string
          dispatch_blocked?: boolean
          dry_run_status?: string
          dry_run_summary: string
          dry_run_title: string
          dry_run_type: string
          event_name?: string | null
          execution_blocked?: boolean
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          safety_blocked?: boolean
          simulated_payload_redacted?: NonNullable<Json>
          simulated_target?: string
          source_proposal_id: string
          would_execute?: boolean
        }
        Update: {
          app_id?: string
          created_at?: string
          created_by_system?: string
          dedupe_key?: string
          dispatch_blocked?: boolean
          dry_run_status?: string
          dry_run_summary?: string
          dry_run_title?: string
          dry_run_type?: string
          event_name?: string | null
          execution_blocked?: boolean
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          safety_blocked?: boolean
          simulated_payload_redacted?: NonNullable<Json>
          simulated_target?: string
          source_proposal_id?: string
          would_execute?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "vos_dry_run_actions_source_proposal_id_fkey"
            columns: ["source_proposal_id"]
            isOneToOne: false
            referencedRelation: "vos_proposal_queue"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_inbound_log: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          event_name: string
          id: string
          idempotency_key: string | null
          outcome: string
          signature_valid: boolean | null
          source_app: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          event_name: string
          id?: string
          idempotency_key?: string | null
          outcome: string
          signature_valid?: boolean | null
          source_app: string
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          event_name?: string
          id?: string
          idempotency_key?: string | null
          outcome?: string
          signature_valid?: boolean | null
          source_app?: string
        }
        Relationships: []
      }
      vos_inbox_receive_audit: {
        Row: {
          app_id: string | null
          dedupe_key: string | null
          event_allowed: boolean | null
          event_name: string | null
          fingerprint_prefix: string | null
          flag_gate_clear: boolean | null
          id: string
          ip_hash: string | null
          kill_switch_clear: boolean | null
          outcome: string | null
          reason: string | null
          received_at: string
          signature_valid: boolean | null
        }
        ComputedFields: never
        Insert: {
          app_id?: string | null
          dedupe_key?: string | null
          event_allowed?: boolean | null
          event_name?: string | null
          fingerprint_prefix?: string | null
          flag_gate_clear?: boolean | null
          id?: string
          ip_hash?: string | null
          kill_switch_clear?: boolean | null
          outcome?: string | null
          reason?: string | null
          received_at?: string
          signature_valid?: boolean | null
        }
        Update: {
          app_id?: string | null
          dedupe_key?: string | null
          event_allowed?: boolean | null
          event_name?: string | null
          fingerprint_prefix?: string | null
          flag_gate_clear?: boolean | null
          id?: string
          ip_hash?: string | null
          kill_switch_clear?: boolean | null
          outcome?: string | null
          reason?: string | null
          received_at?: string
          signature_valid?: boolean | null
        }
        Relationships: []
      }
      vos_integration_action_drafts: {
        Row: {
          approved_scope: NonNullable<Json>
          bulk_action: boolean
          created_at: string
          created_by_system: string
          customer_visible: boolean
          dedupe_key: string
          draft_payload_redacted: NonNullable<Json>
          draft_status: string
          draft_summary: string
          draft_title: string
          external_write_blocked: boolean
          id: string
          integration_action_type: string
          reviewed_at: string | null
          reviewed_by: string | null
          rollback_required: boolean
          source_approval_request_id: string
          source_dry_run_id: string
          source_manual_action_id: string
          source_proposal_id: string
          target_app: string
          target_surface: string
          would_write_external: boolean
        }
        ComputedFields: never
        Insert: {
          approved_scope?: NonNullable<Json>
          bulk_action?: boolean
          created_at?: string
          created_by_system?: string
          customer_visible?: boolean
          dedupe_key: string
          draft_payload_redacted?: NonNullable<Json>
          draft_status?: string
          draft_summary: string
          draft_title: string
          external_write_blocked?: boolean
          id?: string
          integration_action_type: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          rollback_required?: boolean
          source_approval_request_id: string
          source_dry_run_id: string
          source_manual_action_id: string
          source_proposal_id: string
          target_app: string
          target_surface: string
          would_write_external?: boolean
        }
        Update: {
          approved_scope?: NonNullable<Json>
          bulk_action?: boolean
          created_at?: string
          created_by_system?: string
          customer_visible?: boolean
          dedupe_key?: string
          draft_payload_redacted?: NonNullable<Json>
          draft_status?: string
          draft_summary?: string
          draft_title?: string
          external_write_blocked?: boolean
          id?: string
          integration_action_type?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          rollback_required?: boolean
          source_approval_request_id?: string
          source_dry_run_id?: string
          source_manual_action_id?: string
          source_proposal_id?: string
          target_app?: string
          target_surface?: string
          would_write_external?: boolean
        }
        Relationships: []
      }
      vos_kill_switches: {
        Row: {
          created_at: string
          id: string
          reason: string | null
          scope: string
          scope_target: string
          state: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason?: string | null
          scope: string
          scope_target: string
          state?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string | null
          scope?: string
          scope_target?: string
          state?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      vos_killswitch_log: {
        Row: {
          changed_by: string | null
          created_at: string
          id: string
          new_state: string
          prev_state: string | null
          reason: string | null
          scope: string
          scope_target: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          id?: string
          new_state: string
          prev_state?: string | null
          reason?: string | null
          scope: string
          scope_target: string
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          id?: string
          new_state?: string
          prev_state?: string | null
          reason?: string | null
          scope?: string
          scope_target?: string
        }
        Relationships: []
      }
      vos_manual_action_log: {
        Row: {
          action_result: NonNullable<Json>
          action_status: string
          action_summary: string
          action_title: string
          action_type: string
          admin_note: string | null
          app_id: string
          axis_a_snapshot: string
          axis_b_snapshot: string
          created_at: string
          customer_visible: boolean
          dedupe_key: string
          downstream_target: string
          downstream_write_performed: boolean
          event_name: string | null
          executor_jwt_subject: string | null
          executor_role_at_time: string | null
          external_call_performed: boolean
          id: string
          performed_at: string
          performed_by: string
          reviewed_by: string
          rollback_available: boolean
          rollback_status: string | null
          safety_blocked_snapshot: boolean
          second_reviewed_by: string
          source_approval_request_id: string
          source_dry_run_id: string
          source_proposal_id: string
          source_receipt_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_result?: NonNullable<Json>
          action_status?: string
          action_summary: string
          action_title: string
          action_type: string
          admin_note?: string | null
          app_id: string
          axis_a_snapshot?: string
          axis_b_snapshot?: string
          created_at?: string
          customer_visible?: boolean
          dedupe_key: string
          downstream_target?: string
          downstream_write_performed?: boolean
          event_name?: string | null
          executor_jwt_subject?: string | null
          executor_role_at_time?: string | null
          external_call_performed?: boolean
          id?: string
          performed_at?: string
          performed_by: string
          reviewed_by: string
          rollback_available?: boolean
          rollback_status?: string | null
          safety_blocked_snapshot?: boolean
          second_reviewed_by: string
          source_approval_request_id: string
          source_dry_run_id: string
          source_proposal_id: string
          source_receipt_id?: string | null
        }
        Update: {
          action_result?: NonNullable<Json>
          action_status?: string
          action_summary?: string
          action_title?: string
          action_type?: string
          admin_note?: string | null
          app_id?: string
          axis_a_snapshot?: string
          axis_b_snapshot?: string
          created_at?: string
          customer_visible?: boolean
          dedupe_key?: string
          downstream_target?: string
          downstream_write_performed?: boolean
          event_name?: string | null
          executor_jwt_subject?: string | null
          executor_role_at_time?: string | null
          external_call_performed?: boolean
          id?: string
          performed_at?: string
          performed_by?: string
          reviewed_by?: string
          rollback_available?: boolean
          rollback_status?: string | null
          safety_blocked_snapshot?: boolean
          second_reviewed_by?: string
          source_approval_request_id?: string
          source_dry_run_id?: string
          source_proposal_id?: string
          source_receipt_id?: string | null
        }
        Relationships: []
      }
      vos_outbound_log: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          event_name: string
          id: string
          idempotency_key: string | null
          outcome: string
          target_app: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          event_name: string
          id?: string
          idempotency_key?: string | null
          outcome: string
          target_app: string
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          event_name?: string
          id?: string
          idempotency_key?: string | null
          outcome?: string
          target_app?: string
        }
        Relationships: []
      }
      vos_platform_flags: {
        Row: {
          created_at: string
          description: string | null
          flag_key: string
          flag_value: string
          id: string
          locked: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          flag_key: string
          flag_value: string
          id?: string
          locked?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          flag_key?: string
          flag_value?: string
          id?: string
          locked?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      vos_proposal_queue: {
        Row: {
          app_id: string
          confidence: string
          created_at: string
          created_by_system: string
          dedupe_key: string
          dispatch_blocked: boolean
          event_name: string | null
          id: string
          intelligence_category: string
          proposal_status: string
          proposal_summary: string
          proposal_title: string
          proposal_type: string
          reason: string
          reviewed_at: string | null
          reviewed_by: string | null
          risk_level: string
          safety_blocked: boolean
          source_audit_id: string | null
          source_receipt_id: string | null
          would_dispatch: boolean
        }
        ComputedFields: never
        Insert: {
          app_id: string
          confidence: string
          created_at?: string
          created_by_system?: string
          dedupe_key: string
          dispatch_blocked?: boolean
          event_name?: string | null
          id?: string
          intelligence_category: string
          proposal_status?: string
          proposal_summary: string
          proposal_title: string
          proposal_type: string
          reason: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_level: string
          safety_blocked?: boolean
          source_audit_id?: string | null
          source_receipt_id?: string | null
          would_dispatch?: boolean
        }
        Update: {
          app_id?: string
          confidence?: string
          created_at?: string
          created_by_system?: string
          dedupe_key?: string
          dispatch_blocked?: boolean
          event_name?: string | null
          id?: string
          intelligence_category?: string
          proposal_status?: string
          proposal_summary?: string
          proposal_title?: string
          proposal_type?: string
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_level?: string
          safety_blocked?: boolean
          source_audit_id?: string | null
          source_receipt_id?: string | null
          would_dispatch?: boolean
        }
        Relationships: []
      }
      vos_rate_limit_counters: {
        Row: {
          bucket_key: string
          bucket_type: string
          count: number
          created_at: string
          id: string
          scope_target: string
          updated_at: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket_key: string
          bucket_type: string
          count?: number
          created_at?: string
          id?: string
          scope_target: string
          updated_at?: string
          window_start: string
        }
        Update: {
          bucket_key?: string
          bucket_type?: string
          count?: number
          created_at?: string
          id?: string
          scope_target?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      vos_role_rehearsal_log: {
        Row: {
          assertions: NonNullable<Json>
          created_at: string
          created_by: string
          id: string
          notes: string | null
          overall_pass: boolean
          rehearsal_kind: string
          status: string
          target_user_redacted: string | null
        }
        ComputedFields: never
        Insert: {
          assertions?: NonNullable<Json>
          created_at?: string
          created_by: string
          id?: string
          notes?: string | null
          overall_pass?: boolean
          rehearsal_kind: string
          status?: string
          target_user_redacted?: string | null
        }
        Update: {
          assertions?: NonNullable<Json>
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          overall_pass?: boolean
          rehearsal_kind?: string
          status?: string
          target_user_redacted?: string | null
        }
        Relationships: []
      }
      vos_rotation_log: {
        Row: {
          actor_user_id: string | null
          app_key: string
          correlation_id: string
          created_at: string
          event: string
          fingerprint_prefix: string | null
          id: string
          notes: Json | null
          reason_code: string | null
          secret_ref: string | null
          slot: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          app_key: string
          correlation_id: string
          created_at?: string
          event: string
          fingerprint_prefix?: string | null
          id?: string
          notes?: Json | null
          reason_code?: string | null
          secret_ref?: string | null
          slot?: string | null
        }
        Update: {
          actor_user_id?: string | null
          app_key?: string
          correlation_id?: string
          created_at?: string
          event?: string
          fingerprint_prefix?: string | null
          id?: string
          notes?: Json | null
          reason_code?: string | null
          secret_ref?: string | null
          slot?: string | null
        }
        Relationships: []
      }
      vos_secret_slot_state: {
        Row: {
          active_secret_ref: string
          app_key: string
          id: string
          next_secret_ref: string | null
          previous_grace_expires_at: string | null
          previous_secret_ref: string | null
          rotation_correlation_id: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active_secret_ref: string
          app_key: string
          id?: string
          next_secret_ref?: string | null
          previous_grace_expires_at?: string | null
          previous_secret_ref?: string | null
          rotation_correlation_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active_secret_ref?: string
          app_key?: string
          id?: string
          next_secret_ref?: string | null
          previous_grace_expires_at?: string | null
          previous_secret_ref?: string | null
          rotation_correlation_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      vos_signed_inbox: {
        Row: {
          app_id: string | null
          attempt_count: number
          created_at: string
          dedupe_key: string | null
          event_name: string
          fingerprint_prefix: string | null
          id: string
          idempotency_key: string
          last_error: string | null
          payload: NonNullable<Json>
          processed_at: string | null
          processing_state: string
          received_at: string
          redacted_payload: Json | null
          safe_summary: string | null
          signature: string
          signature_header: string | null
          signature_version: string
          source_app: string
          ts: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_id?: string | null
          attempt_count?: number
          created_at?: string
          dedupe_key?: string | null
          event_name: string
          fingerprint_prefix?: string | null
          id?: string
          idempotency_key: string
          last_error?: string | null
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_state?: string
          received_at?: string
          redacted_payload?: Json | null
          safe_summary?: string | null
          signature: string
          signature_header?: string | null
          signature_version?: string
          source_app: string
          ts?: number | null
          updated_at?: string
        }
        Update: {
          app_id?: string | null
          attempt_count?: number
          created_at?: string
          dedupe_key?: string | null
          event_name?: string
          fingerprint_prefix?: string | null
          id?: string
          idempotency_key?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_state?: string
          received_at?: string
          redacted_payload?: Json | null
          safe_summary?: string | null
          signature?: string
          signature_header?: string | null
          signature_version?: string
          source_app?: string
          ts?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      vos_spoke_lifecycle_log: {
        Row: {
          action: string
          actor_user_id: string | null
          app_key: string
          created_at: string
          detail: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          app_key: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          app_key?: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      vos_strategy_directives: {
        Row: {
          closed_at: string | null
          created_at: string
          created_by: string | null
          goal_text: string
          horizon_days: number
          id: string
          kpi_target: NonNullable<Json>
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          goal_text: string
          horizon_days?: number
          id?: string
          kpi_target?: NonNullable<Json>
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          goal_text?: string
          horizon_days?: number
          id?: string
          kpi_target?: NonNullable<Json>
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      vos_strategy_proposals: {
        Row: {
          app_key: string
          created_at: string
          detail: NonNullable<Json>
          directive_id: string | null
          id: string
          review_state: string
          reviewed_at: string | null
          reviewed_by: string | null
          snapshot_id: string | null
          summary: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          created_at?: string
          detail?: NonNullable<Json>
          directive_id?: string | null
          id?: string
          review_state?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          snapshot_id?: string | null
          summary: string
        }
        Update: {
          app_key?: string
          created_at?: string
          detail?: NonNullable<Json>
          directive_id?: string | null
          id?: string
          review_state?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          snapshot_id?: string | null
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "vos_strategy_proposals_directive_id_fkey"
            columns: ["directive_id"]
            isOneToOne: false
            referencedRelation: "vos_strategy_directives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vos_strategy_proposals_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "vos_strategy_snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_strategy_snapshots: {
        Row: {
          app_key: string
          directive_id: string | null
          id: string
          kind: string
          nonce: string | null
          payload: NonNullable<Json>
          received_at: string
          signature: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          app_key: string
          directive_id?: string | null
          id?: string
          kind: string
          nonce?: string | null
          payload?: NonNullable<Json>
          received_at?: string
          signature?: string | null
          verified?: boolean
        }
        Update: {
          app_key?: string
          directive_id?: string | null
          id?: string
          kind?: string
          nonce?: string | null
          payload?: NonNullable<Json>
          received_at?: string
          signature?: string | null
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "vos_strategy_snapshots_directive_id_fkey"
            columns: ["directive_id"]
            isOneToOne: false
            referencedRelation: "vos_strategy_directives"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_strategy_targets: {
        Row: {
          app_key: string
          created_at: string
          delivered_at: string | null
          delivery_status: string
          directive_id: string
          error: string | null
          id: string
          nonce: string | null
        }
        ComputedFields: never
        Insert: {
          app_key: string
          created_at?: string
          delivered_at?: string | null
          delivery_status?: string
          directive_id: string
          error?: string | null
          id?: string
          nonce?: string | null
        }
        Update: {
          app_key?: string
          created_at?: string
          delivered_at?: string | null
          delivery_status?: string
          directive_id?: string
          error?: string | null
          id?: string
          nonce?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vos_strategy_targets_directive_id_fkey"
            columns: ["directive_id"]
            isOneToOne: false
            referencedRelation: "vos_strategy_directives"
            referencedColumns: ["id"]
          },
        ]
      }
      vos_suite_apps: {
        Row: {
          allowed_contact_types: string[]
          app_key: string
          bridge_secret_slot: string
          capabilities: NonNullable<Json>
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes: string | null
          persona: string
          role: string
          room: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          allowed_contact_types?: string[]
          app_key: string
          bridge_secret_slot: string
          capabilities?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          persona: string
          role?: string
          room: string
          updated_at?: string
          url: string
        }
        Update: {
          allowed_contact_types?: string[]
          app_key?: string
          bridge_secret_slot?: string
          capabilities?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          persona?: string
          role?: string
          room?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      vos_suite_telemetry: {
        Row: {
          app_key: string
          detail: NonNullable<Json>
          error: string | null
          http_status: number | null
          id: string
          latency_ms: number | null
          ok: boolean
          probed_at: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          detail?: NonNullable<Json>
          error?: string | null
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          ok: boolean
          probed_at?: string
        }
        Update: {
          app_key?: string
          detail?: NonNullable<Json>
          error?: string | null
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          ok?: boolean
          probed_at?: string
        }
        Relationships: []
      }
      wellness_conditions: {
        Row: {
          created_at: string
          deleted_at: string | null
          detail: string | null
          id: string
          item_type: string
          name: string
          notes: string | null
          started_on: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          detail?: string | null
          id?: string
          item_type: string
          name: string
          notes?: string | null
          started_on?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          detail?: string | null
          id?: string
          item_type?: string
          name?: string
          notes?: string | null
          started_on?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wellness_documents: {
        Row: {
          category: string
          created_at: string
          deleted_at: string | null
          doctor_name: string | null
          facility: string | null
          file_name: string | null
          file_path: string | null
          follow_up_date: string | null
          id: string
          mime_type: string | null
          notes: string | null
          report_date: string | null
          size_bytes: number | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          deleted_at?: string | null
          doctor_name?: string | null
          facility?: string | null
          file_name?: string | null
          file_path?: string | null
          follow_up_date?: string | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          report_date?: string | null
          size_bytes?: number | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          deleted_at?: string | null
          doctor_name?: string | null
          facility?: string | null
          file_name?: string | null
          file_path?: string | null
          follow_up_date?: string | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          report_date?: string | null
          size_bytes?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wellness_goals: {
        Row: {
          created_at: string
          deleted_at: string | null
          domain: string
          id: string
          notes: string | null
          starting_value: number | null
          status: string
          target_date: string | null
          target_metric: string | null
          target_value: number | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          domain?: string
          id?: string
          notes?: string | null
          starting_value?: number | null
          status?: string
          target_date?: string | null
          target_metric?: string | null
          target_value?: number | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          domain?: string
          id?: string
          notes?: string | null
          starting_value?: number | null
          status?: string
          target_date?: string | null
          target_metric?: string | null
          target_value?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wellness_journal: {
        Row: {
          created_at: string
          deleted_at: string | null
          energy_level: number | null
          entry_date: string
          goal_focus: string | null
          gratitude: string | null
          id: string
          meditation_minutes: number | null
          mood: string | null
          notes: string
          sleep_quality: number | null
          stress_level: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          energy_level?: number | null
          entry_date?: string
          goal_focus?: string | null
          gratitude?: string | null
          id?: string
          meditation_minutes?: number | null
          mood?: string | null
          notes?: string
          sleep_quality?: number | null
          stress_level?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          energy_level?: number | null
          entry_date?: string
          goal_focus?: string | null
          gratitude?: string | null
          id?: string
          meditation_minutes?: number | null
          mood?: string | null
          notes?: string
          sleep_quality?: number | null
          stress_level?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wellness_metrics: {
        Row: {
          body_fat_pct: number | null
          created_at: string
          deleted_at: string | null
          diastolic_bp: number | null
          id: string
          notes: string | null
          recorded_on: string
          resting_hr: number | null
          sleep_hours: number | null
          steps: number | null
          systolic_bp: number | null
          updated_at: string
          user_id: string
          waist_cm: number | null
          water_ml: number | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          body_fat_pct?: number | null
          created_at?: string
          deleted_at?: string | null
          diastolic_bp?: number | null
          id?: string
          notes?: string | null
          recorded_on?: string
          resting_hr?: number | null
          sleep_hours?: number | null
          steps?: number | null
          systolic_bp?: number | null
          updated_at?: string
          user_id: string
          waist_cm?: number | null
          water_ml?: number | null
          weight_kg?: number | null
        }
        Update: {
          body_fat_pct?: number | null
          created_at?: string
          deleted_at?: string | null
          diastolic_bp?: number | null
          id?: string
          notes?: string | null
          recorded_on?: string
          resting_hr?: number | null
          sleep_hours?: number | null
          steps?: number | null
          systolic_bp?: number | null
          updated_at?: string
          user_id?: string
          waist_cm?: number | null
          water_ml?: number | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      wellness_workouts: {
        Row: {
          activity: string
          calories_burned: number | null
          category: string
          created_at: string
          deleted_at: string | null
          distance_km: number | null
          duration_minutes: number | null
          id: string
          intensity: string | null
          notes: string | null
          updated_at: string
          user_id: string
          workout_date: string
        }
        ComputedFields: never
        Insert: {
          activity: string
          calories_burned?: number | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          distance_km?: number | null
          duration_minutes?: number | null
          id?: string
          intensity?: string | null
          notes?: string | null
          updated_at?: string
          user_id: string
          workout_date?: string
        }
        Update: {
          activity?: string
          calories_burned?: number | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          distance_km?: number | null
          duration_minutes?: number | null
          id?: string
          intensity?: string | null
          notes?: string | null
          updated_at?: string
          user_id?: string
          workout_date?: string
        }
        Relationships: []
      }
      whatsapp_action_log: {
        Row: {
          action_type: string
          chat_key: string
          chat_title: string | null
          created_at: string
          deleted_at: string | null
          id: string
          meta_json: NonNullable<Json>
          related_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          chat_key: string
          chat_title?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          meta_json?: NonNullable<Json>
          related_id?: string | null
          user_id: string
        }
        Update: {
          action_type?: string
          chat_key?: string
          chat_title?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          meta_json?: NonNullable<Json>
          related_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      close_paper_trade: {
        Args: {
          p_exit_date: string
          p_exit_price: number
          p_lesson: string
          p_rule_followed: boolean
          p_trade_id: string
          p_user_id: string
        }
        Returns: {
          asset_type: string
          calendar_checked: boolean
          created_at: string
          currency: string
          deleted_at: string | null
          direction: string | null
          entry_price: number | null
          exit_date: string | null
          exit_price: number | null
          id: string
          is_legacy: boolean
          lesson: string | null
          notes: string | null
          occurred_at: string
          pnl_zar: number | null
          position_size: number | null
          price_at_time: number
          qty: number
          r_multiple: number | null
          reason: string | null
          risk_amount_zar: number | null
          risk_percent: number | null
          rule_followed: boolean | null
          setup_name: string | null
          side: string
          status: string
          stop_loss: number | null
          symbol: string
          target_price: number | null
          timeframe: string | null
          tradingview_symbol: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "invest_paper_trades"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_tasks_by_priority: {
        Args: { p_limit?: number; p_project_id?: string; p_user_id: string }
        Returns: {
          created_at: string
          due_date: string
          id: string
          last_touched_at: string
          priority: string
          project_id: string
          status: string
          title: string
        }[]
      }
      has_active_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hub_merge_contacts: {
        Args: { duplicate_ids: string[]; primary_id: string }
        Returns: Json
      }
      normalize_phone_e164: {
        Args: { default_cc?: string; p: string }
        Returns: string
      }
      open_paper_trade: {
        Args: {
          p_calendar_checked: boolean
          p_direction: string
          p_entry: number
          p_reason: string
          p_setup_name: string
          p_stop: number
          p_symbol: string
          p_target: number
          p_timeframe: string
          p_tradingview_symbol: string
          p_user_id: string
        }
        Returns: {
          asset_type: string
          calendar_checked: boolean
          created_at: string
          currency: string
          deleted_at: string | null
          direction: string | null
          entry_price: number | null
          exit_date: string | null
          exit_price: number | null
          id: string
          is_legacy: boolean
          lesson: string | null
          notes: string | null
          occurred_at: string
          pnl_zar: number | null
          position_size: number | null
          price_at_time: number
          qty: number
          r_multiple: number | null
          reason: string | null
          risk_amount_zar: number | null
          risk_percent: number | null
          rule_followed: boolean | null
          setup_name: string | null
          side: string
          status: string
          stop_loss: number | null
          symbol: string
          target_price: number | null
          timeframe: string | null
          tradingview_symbol: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "invest_paper_trades"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      priority_rank: { Args: { p: string }; Returns: number }
      revoke_user_role: {
        Args: {
          _reason: string
          _role: Database["public"]["Enums"]["app_role"]
          _target_user_id: string
        }
        Returns: string
      }
      save_trading_plan: {
        Args: { p_patch: Json; p_user_id: string }
        Returns: {
          created_at: string
          daily_routine: string | null
          deleted_at: string | null
          entry_rules: string | null
          id: string
          markets: string | null
          no_trade_rules: string | null
          risk_rules: string | null
          stop_rules: string | null
          target_rules: string | null
          timeframes: string | null
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "trading_plans"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_lesson_progress: {
        Args: {
          p_lesson_no: number
          p_notes?: string
          p_status: string
          p_user_id: string
        }
        Returns: {
          id: string
          lesson_no: number
          notes: string | null
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "trading_course_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      trading_assert_caller: { Args: { p_user_id: string }; Returns: undefined }
      trading_stats: {
        Args: { p_from?: string; p_to?: string; p_user_id: string }
        Returns: Json
      }
      upsert_personal_contact: {
        Args: { p: Json }
        Returns: {
          branch: string | null
          business_name: string | null
          category: string
          created_at: string
          deleted_at: string | null
          email: string | null
          full_name: string
          google_account_id: string | null
          google_etag: string | null
          google_last_synced_at: string | null
          google_resource_name: string | null
          google_sync_error: string | null
          google_sync_status: string
          id: string
          linked_task_ids: string[]
          notes: string | null
          phones: string[]
          primary_phone_e164: string | null
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "personal_contacts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      vos_compute_source_chain_hash: {
        Args: { approval_id: string }
        Returns: string
      }
      vos_execute_platform_flag_flip: {
        Args: { p_approval_id: string }
        Returns: Json
      }
      vos_generic_first_review: {
        Args: { p_approval_id: string }
        Returns: Json
      }
      vos_generic_reject: {
        Args: { p_approval_id: string; p_reason: string }
        Returns: Json
      }
      vos_generic_second_review: {
        Args: { p_approval_id: string }
        Returns: Json
      }
      vos_run_revocation_rehearsal_once: {
        Args: { _reason: string }
        Returns: Json
      }
      vos_simulate_revocation: {
        Args: { _reason: string; _target_user_id: string }
        Returns: Json
      }
      vos_solo_approve: { Args: { p_approval_id: string }; Returns: Json }
      vos_step5d_create_rehearsal: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      vos_step5d_first_review: {
        Args: { p_approval_id: string }
        Returns: Json
      }
      vos_step5d_second_review: {
        Args: { p_approval_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "governance_reviewer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "governance_reviewer"],
    },
  },
} as const
