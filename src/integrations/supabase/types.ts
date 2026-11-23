export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: { extensions?: Json; operationName?: string; query?: string; variables?: Json };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      accounts: {
        Row: {
          archived_at: string | null;
          created_at: string;
          currency: string;
          id: string;
          initial_balance_cents: number;
          name: string;
          opened_on: string | null;
          space_id: string;
          type: Database["public"]["Enums"]["account_type"];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          archived_at?: string | null;
          created_at?: string;
          currency?: string;
          id?: string;
          initial_balance_cents?: number;
          name: string;
          opened_on?: string | null;
          space_id: string;
          type?: Database["public"]["Enums"]["account_type"];
          updated_at?: string;
        };
        Update: {
          archived_at?: string | null;
          created_at?: string;
          currency?: string;
          id?: string;
          initial_balance_cents?: number;
          name?: string;
          opened_on?: string | null;
          space_id?: string;
          type?: Database["public"]["Enums"]["account_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "accounts_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          archived_at: string | null;
          created_at: string;
          id: string;
          kind: Database["public"]["Enums"]["category_kind"] | null;
          name: string;
          parent_id: string | null;
          space_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          archived_at?: string | null;
          created_at?: string;
          id?: string;
          kind?: Database["public"]["Enums"]["category_kind"] | null;
          name: string;
          parent_id?: string | null;
          space_id: string;
          updated_at?: string;
        };
        Update: {
          archived_at?: string | null;
          created_at?: string;
          id?: string;
          kind?: Database["public"]["Enums"]["category_kind"] | null;
          name?: string;
          parent_id?: string | null;
          space_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "categories_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      deadlines: {
        Row: {
          account_id: string;
          amount_cents: number;
          category_id: string;
          completed_at: string | null;
          created_at: string;
          created_by: string;
          direction: Database["public"]["Enums"]["tx_direction"];
          due_on: string;
          id: string;
          notes: string | null;
          space_id: string;
          status: Database["public"]["Enums"]["deadline_status"];
          title: string;
          transaction_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          amount_cents: number;
          category_id: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string;
          direction: Database["public"]["Enums"]["tx_direction"];
          due_on: string;
          id?: string;
          notes?: string | null;
          space_id: string;
          status?: Database["public"]["Enums"]["deadline_status"];
          title: string;
          transaction_id?: string | null;
          updated_at?: string;
        };
        Update: {
          account_id?: string;
          amount_cents?: number;
          category_id?: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string;
          direction?: Database["public"]["Enums"]["tx_direction"];
          due_on?: string;
          id?: string;
          notes?: string | null;
          space_id?: string;
          status?: Database["public"]["Enums"]["deadline_status"];
          title?: string;
          transaction_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "deadlines_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "deadlines_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deadlines_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deadlines_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deadlines_transaction_id_fkey";
            columns: ["transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
        ];
      };
      financial_debts: {
        Row: {
          annual_interest_rate: number | null;
          archived_at: string | null;
          created_at: string;
          created_by: string;
          currency: string;
          due_on: string | null;
          id: string;
          lender: string | null;
          monthly_payment_cents: number | null;
          name: string;
          notes: string | null;
          original_principal_cents: number;
          outstanding_balance_cents: number;
          space_id: string;
          started_on: string | null;
          type: Database["public"]["Enums"]["debt_type"];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          annual_interest_rate?: number | null;
          archived_at?: string | null;
          created_at?: string;
          created_by?: string;
          currency?: string;
          due_on?: string | null;
          id?: string;
          lender?: string | null;
          monthly_payment_cents?: number | null;
          name: string;
          notes?: string | null;
          original_principal_cents: number;
          outstanding_balance_cents: number;
          space_id: string;
          started_on?: string | null;
          type?: Database["public"]["Enums"]["debt_type"];
          updated_at?: string;
        };
        Update: {
          annual_interest_rate?: number | null;
          archived_at?: string | null;
          created_at?: string;
          created_by?: string;
          currency?: string;
          due_on?: string | null;
          id?: string;
          lender?: string | null;
          monthly_payment_cents?: number | null;
          name?: string;
          notes?: string | null;
          original_principal_cents?: number;
          outstanding_balance_cents?: number;
          space_id?: string;
          started_on?: string | null;
          type?: Database["public"]["Enums"]["debt_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "financial_debts_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      investment_trades: {
        Row: {
          account_id: string;
          amount_cents: number;
          created_at: string;
          created_by: string;
          deleted_at: string | null;
          description: string | null;
          id: string;
          invested_delta_cents: number;
          investment_id: string;
          kind: Database["public"]["Enums"]["investment_trade_kind"];
          occurred_on: string;
          quantity: number;
          seq: number;
          space_id: string;
          transaction_id: string;
          updated_at: string;
          value_delta_cents: number;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          amount_cents: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          id?: string;
          invested_delta_cents: number;
          investment_id: string;
          kind: Database["public"]["Enums"]["investment_trade_kind"];
          occurred_on: string;
          quantity: number;
          seq?: never;
          space_id: string;
          transaction_id: string;
          updated_at?: string;
          value_delta_cents: number;
        };
        Update: {
          account_id?: string;
          amount_cents?: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          id?: string;
          invested_delta_cents?: number;
          investment_id?: string;
          kind?: Database["public"]["Enums"]["investment_trade_kind"];
          occurred_on?: string;
          quantity?: number;
          seq?: never;
          space_id?: string;
          transaction_id?: string;
          updated_at?: string;
          value_delta_cents?: number;
        };
        Relationships: [
          {
            foreignKeyName: "investment_trades_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "investment_trades_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "investment_trades_investment_id_fkey";
            columns: ["investment_id"];
            isOneToOne: false;
            referencedRelation: "investments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "investment_trades_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "investment_trades_transaction_id_fkey";
            columns: ["transaction_id"];
            isOneToOne: true;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
        ];
      };
      investments: {
        Row: {
          account_id: string | null;
          archived_at: string | null;
          created_at: string;
          created_by: string;
          currency: string;
          current_value_cents: number;
          id: string;
          invested_amount_cents: number;
          name: string;
          notes: string | null;
          quantity: number | null;
          space_id: string;
          ticker: string | null;
          type: Database["public"]["Enums"]["investment_type"];
          updated_at: string;
          valuation_date: string;
        };
        ComputedFields: never;
        Insert: {
          account_id?: string | null;
          archived_at?: string | null;
          created_at?: string;
          created_by?: string;
          currency?: string;
          current_value_cents: number;
          id?: string;
          invested_amount_cents?: number;
          name: string;
          notes?: string | null;
          quantity?: number | null;
          space_id: string;
          ticker?: string | null;
          type?: Database["public"]["Enums"]["investment_type"];
          updated_at?: string;
          valuation_date?: string;
        };
        Update: {
          account_id?: string | null;
          archived_at?: string | null;
          created_at?: string;
          created_by?: string;
          currency?: string;
          current_value_cents?: number;
          id?: string;
          invested_amount_cents?: number;
          name?: string;
          notes?: string | null;
          quantity?: number | null;
          space_id?: string;
          ticker?: string | null;
          type?: Database["public"]["Enums"]["investment_type"];
          updated_at?: string;
          valuation_date?: string;
        };
        Relationships: [
          {
            foreignKeyName: "investments_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "investments_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "investments_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          created_at: string;
          display_name: string;
          id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          display_name?: string;
          id: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          display_name?: string;
          id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      recurring_items: {
        Row: {
          account_id: string;
          active: boolean;
          amount_cents: number;
          category_id: string;
          created_at: string;
          created_by: string;
          description: string;
          direction: Database["public"]["Enums"]["tx_direction"];
          end_on: string | null;
          frequency: Database["public"]["Enums"]["recurrence_frequency"];
          id: string;
          next_due_on: string;
          space_id: string;
          start_on: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          active?: boolean;
          amount_cents: number;
          category_id: string;
          created_at?: string;
          created_by?: string;
          description: string;
          direction: Database["public"]["Enums"]["tx_direction"];
          end_on?: string | null;
          frequency: Database["public"]["Enums"]["recurrence_frequency"];
          id?: string;
          next_due_on: string;
          space_id: string;
          start_on: string;
          updated_at?: string;
        };
        Update: {
          account_id?: string;
          active?: boolean;
          amount_cents?: number;
          category_id?: string;
          created_at?: string;
          created_by?: string;
          description?: string;
          direction?: Database["public"]["Enums"]["tx_direction"];
          end_on?: string | null;
          frequency?: Database["public"]["Enums"]["recurrence_frequency"];
          id?: string;
          next_due_on?: string;
          space_id?: string;
          start_on?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "recurring_items_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "recurring_items_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "recurring_items_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "recurring_items_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      shared_expense_shares: {
        Row: {
          amount_cents: number;
          expense_id: string;
          member_user_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          expense_id: string;
          member_user_id: string;
        };
        Update: {
          amount_cents?: number;
          expense_id?: string;
          member_user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shared_expense_shares_expense_id_fkey";
            columns: ["expense_id"];
            isOneToOne: false;
            referencedRelation: "shared_expenses";
            referencedColumns: ["id"];
          },
        ];
      };
      shared_expenses: {
        Row: {
          amount_cents: number;
          category_id: string;
          created_at: string;
          created_by: string;
          deleted_at: string | null;
          description: string;
          id: string;
          linked_transaction_id: string | null;
          occurred_on: string;
          paid_by_user_id: string;
          space_id: string;
          split_mode: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          category_id: string;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description: string;
          id?: string;
          linked_transaction_id?: string | null;
          occurred_on: string;
          paid_by_user_id: string;
          space_id: string;
          split_mode?: string;
          updated_at?: string;
        };
        Update: {
          amount_cents?: number;
          category_id?: string;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string;
          id?: string;
          linked_transaction_id?: string | null;
          occurred_on?: string;
          paid_by_user_id?: string;
          space_id?: string;
          split_mode?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shared_expenses_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "shared_expenses_linked_transaction_id_fkey";
            columns: ["linked_transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "shared_expenses_payer_membership_fk";
            columns: ["space_id", "paid_by_user_id"];
            isOneToOne: false;
            referencedRelation: "space_memberships";
            referencedColumns: ["space_id", "user_id"];
          },
          {
            foreignKeyName: "shared_expenses_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      shared_settlements: {
        Row: {
          amount_cents: number;
          created_at: string;
          created_by: string;
          deleted_at: string | null;
          from_user_id: string;
          id: string;
          kind: string;
          linked_transaction_id: string | null;
          note: string | null;
          occurred_on: string;
          space_id: string;
          to_user_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          from_user_id: string;
          id?: string;
          kind?: string;
          linked_transaction_id?: string | null;
          note?: string | null;
          occurred_on: string;
          space_id: string;
          to_user_id: string;
          updated_at?: string;
        };
        Update: {
          amount_cents?: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          from_user_id?: string;
          id?: string;
          kind?: string;
          linked_transaction_id?: string | null;
          note?: string | null;
          occurred_on?: string;
          space_id?: string;
          to_user_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shared_settlements_linked_transaction_id_fkey";
            columns: ["linked_transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "shared_settlements_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "shared_settlements_space_id_from_user_id_fkey";
            columns: ["space_id", "from_user_id"];
            isOneToOne: false;
            referencedRelation: "space_memberships";
            referencedColumns: ["space_id", "user_id"];
          },
          {
            foreignKeyName: "shared_settlements_space_id_to_user_id_fkey";
            columns: ["space_id", "to_user_id"];
            isOneToOne: false;
            referencedRelation: "space_memberships";
            referencedColumns: ["space_id", "user_id"];
          },
        ];
      };
      space_invitations: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          invited_by: string;
          role: Database["public"]["Enums"]["space_role"];
          space_id: string;
          status: Database["public"]["Enums"]["invitation_status"];
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          invited_by: string;
          role?: Database["public"]["Enums"]["space_role"];
          space_id: string;
          status?: Database["public"]["Enums"]["invitation_status"];
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          invited_by?: string;
          role?: Database["public"]["Enums"]["space_role"];
          space_id?: string;
          status?: Database["public"]["Enums"]["invitation_status"];
        };
        Relationships: [
          {
            foreignKeyName: "space_invitations_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      space_memberships: {
        Row: {
          created_at: string;
          role: Database["public"]["Enums"]["space_role"];
          space_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          role: Database["public"]["Enums"]["space_role"];
          space_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          role?: Database["public"]["Enums"]["space_role"];
          space_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "space_memberships_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      spaces: {
        Row: {
          archived_at: string | null;
          created_at: string;
          created_by: string;
          id: string;
          kind: Database["public"]["Enums"]["space_kind"];
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          archived_at?: string | null;
          created_at?: string;
          created_by: string;
          id?: string;
          kind: Database["public"]["Enums"]["space_kind"];
          name: string;
          updated_at?: string;
        };
        Update: {
          archived_at?: string | null;
          created_at?: string;
          created_by?: string;
          id?: string;
          kind?: Database["public"]["Enums"]["space_kind"];
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      transaction_revisions: {
        Row: {
          action: string;
          changed_at: string;
          changed_by: string | null;
          id: number;
          new_row: Json | null;
          old_row: Json | null;
          space_id: string;
          transaction_id: string;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          changed_at?: string;
          changed_by?: string | null;
          id?: number;
          new_row?: Json | null;
          old_row?: Json | null;
          space_id: string;
          transaction_id: string;
        };
        Update: {
          action?: string;
          changed_at?: string;
          changed_by?: string | null;
          id?: number;
          new_row?: Json | null;
          old_row?: Json | null;
          space_id?: string;
          transaction_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "transaction_revisions_transaction_id_fkey";
            columns: ["transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
        ];
      };
      transactions: {
        Row: {
          account_id: string;
          amount_cents: number;
          category_id: string | null;
          created_at: string;
          created_by: string;
          deleted_at: string | null;
          description: string | null;
          direction: Database["public"]["Enums"]["tx_direction"];
          id: string;
          occurred_on: string;
          operation_type: Database["public"]["Enums"]["tx_operation"];
          space_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          amount_cents: number;
          category_id?: string | null;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          direction: Database["public"]["Enums"]["tx_direction"];
          id?: string;
          occurred_on: string;
          operation_type?: Database["public"]["Enums"]["tx_operation"];
          space_id: string;
          updated_at?: string;
        };
        Update: {
          account_id?: string;
          amount_cents?: number;
          category_id?: string | null;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          direction?: Database["public"]["Enums"]["tx_direction"];
          id?: string;
          occurred_on?: string;
          operation_type?: Database["public"]["Enums"]["tx_operation"];
          space_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "transactions_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "transactions_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transactions_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transactions_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      transfer_transaction_links: {
        Row: {
          created_at: string;
          role: string;
          transaction_id: string;
          transfer_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          role: string;
          transaction_id: string;
          transfer_id: string;
        };
        Update: {
          created_at?: string;
          role?: string;
          transaction_id?: string;
          transfer_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "transfer_transaction_links_transaction_id_fkey";
            columns: ["transaction_id"];
            isOneToOne: true;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transfer_transaction_links_transfer_id_fkey";
            columns: ["transfer_id"];
            isOneToOne: false;
            referencedRelation: "transfers";
            referencedColumns: ["id"];
          },
        ];
      };
      transfers: {
        Row: {
          amount_cents: number;
          created_at: string;
          created_by: string;
          deleted_at: string | null;
          description: string | null;
          destination_account_id: string;
          destination_transaction_id: string | null;
          id: string;
          occurred_on: string;
          source_account_id: string;
          source_transaction_id: string | null;
          space_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          destination_account_id: string;
          destination_transaction_id?: string | null;
          id?: string;
          occurred_on: string;
          source_account_id: string;
          source_transaction_id?: string | null;
          space_id: string;
          updated_at?: string;
        };
        Update: {
          amount_cents?: number;
          created_at?: string;
          created_by?: string;
          deleted_at?: string | null;
          description?: string | null;
          destination_account_id?: string;
          destination_transaction_id?: string | null;
          id?: string;
          occurred_on?: string;
          source_account_id?: string;
          source_transaction_id?: string | null;
          space_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "transfers_destination_account_id_fkey";
            columns: ["destination_account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "transfers_destination_account_id_fkey";
            columns: ["destination_account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transfers_destination_transaction_id_fkey";
            columns: ["destination_transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transfers_source_account_id_fkey";
            columns: ["source_account_id"];
            isOneToOne: false;
            referencedRelation: "account_balances";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "transfers_source_account_id_fkey";
            columns: ["source_account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transfers_source_transaction_id_fkey";
            columns: ["source_transaction_id"];
            isOneToOne: false;
            referencedRelation: "transactions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transfers_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      account_balances: {
        Row: {
          account_id: string;
          balance_cents: number | null;
          space_id: string;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "accounts_space_id_fkey";
            columns: ["space_id"];
            isOneToOne: false;
            referencedRelation: "spaces";
            referencedColumns: ["id"];
          },
        ];
      };
      net_worth_totals: {
        Row: {
          amount_cents: number | null;
          component: string | null;
          currency: string | null;
          space_id: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      accept_invitation: { Args: { _invitation: string }; Returns: string };
      advance_recurring_due: { Args: { _expected_due: string; _id: string }; Returns: string };
      cancel_deadline: { Args: { _id: string }; Returns: undefined };
      category_root_kind: {
        Args: { _cat: string };
        Returns: Database["public"]["Enums"]["category_kind"];
      };
      complete_deadline: { Args: { _id: string }; Returns: string };
      confirm_recurring_item: { Args: { _expected_due: string; _id: string }; Returns: string };
      create_shared_space: { Args: { _name: string }; Returns: string };
      create_starter_categories: { Args: { _space: string }; Returns: undefined };
      create_transfer: {
        Args: {
          _amount_cents: number;
          _description?: string;
          _destination_account: string;
          _occurred_on: string;
          _source_account: string;
        };
        Returns: string;
      };
      current_email: { Args: Record<PropertyKey, never>; Returns: string };
      delete_investment_trade: { Args: { _trade: string }; Returns: undefined };
      delete_shared_expense: { Args: { _id: string }; Returns: undefined };
      delete_shared_settlement: { Args: { _id: string }; Returns: undefined };
      delete_transfer: { Args: { _transfer: string }; Returns: undefined };
      has_space_role: {
        Args: {
          _roles: Database["public"]["Enums"]["space_role"][];
          _space: string;
          _user: string;
        };
        Returns: boolean;
      };
      invite_to_space: {
        Args: { _email: string; _role?: Database["public"]["Enums"]["space_role"]; _space: string };
        Returns: string;
      };
      is_personal_space: { Args: { _space: string }; Returns: boolean };
      is_space_member: { Args: { _space: string; _user: string }; Returns: boolean };
      next_recurring_date: {
        Args: {
          _current: string;
          _frequency: Database["public"]["Enums"]["recurrence_frequency"];
          _start: string;
        };
        Returns: string;
      };
      record_investment_trade: {
        Args: {
          _account: string;
          _amount_cents: number;
          _description?: string;
          _investment: string;
          _kind: Database["public"]["Enums"]["investment_trade_kind"];
          _occurred_on: string;
          _quantity: number;
        };
        Returns: string;
      };
      save_shared_expense: {
        Args: {
          _amount_cents: number;
          _category_id: string;
          _description: string;
          _id: string;
          _linked_transaction_id?: string;
          _occurred_on: string;
          _paid_by_user_id: string;
          _shares: Json;
          _space_id: string;
          _split_mode: string;
        };
        Returns: string;
      };
      save_shared_settlement: {
        Args: {
          _amount_cents: number;
          _from_user_id: string;
          _id: string;
          _kind: string;
          _linked_transaction_id?: string;
          _note: string;
          _occurred_on: string;
          _space_id: string;
          _to_user_id: string;
        };
        Returns: string;
      };
      seed_space_categories: { Args: { _space: string }; Returns: undefined };
      shares_shared_space: { Args: { _a: string; _b: string }; Returns: boolean };
      unlink_shared_expense_transaction: { Args: { _id: string }; Returns: undefined };
      update_transfer: {
        Args: {
          _amount_cents: number;
          _description?: string;
          _destination_account: string;
          _occurred_on: string;
          _source_account: string;
          _transfer: string;
        };
        Returns: undefined;
      };
      validate_transfer: { Args: { _transfer: string }; Returns: undefined };
    };
    Enums: {
      account_type: "checking" | "savings" | "card" | "cash" | "other" | "brokerage";
      category_kind: "income" | "expense";
      deadline_status: "pending" | "completed" | "cancelled";
      debt_type: "mortgage" | "loan" | "financing" | "other";
      investment_trade_kind: "buy" | "sell";
      investment_type: "etf" | "stock" | "bond" | "fund" | "crypto" | "other";
      invitation_status: "pending" | "accepted" | "revoked";
      recurrence_frequency: "weekly" | "monthly" | "yearly";
      space_kind: "personal" | "shared";
      space_role: "owner" | "member" | "viewer";
      tx_direction: "inflow" | "outflow";
      tx_operation: "ordinary" | "transfer" | "investment";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      account_type: ["checking", "savings", "card", "cash", "other", "brokerage"],
      category_kind: ["income", "expense"],
      deadline_status: ["pending", "completed", "cancelled"],
      debt_type: ["mortgage", "loan", "financing", "other"],
      investment_trade_kind: ["buy", "sell"],
      investment_type: ["etf", "stock", "bond", "fund", "crypto", "other"],
      invitation_status: ["pending", "accepted", "revoked"],
      recurrence_frequency: ["weekly", "monthly", "yearly"],
      space_kind: ["personal", "shared"],
      space_role: ["owner", "member", "viewer"],
      tx_direction: ["inflow", "outflow"],
      tx_operation: ["ordinary", "transfer", "investment"],
    },
  },
} as const;
