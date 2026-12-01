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
      academy_attempts: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          correct_count: number
          id: string
          module_id: string
          passed: boolean
          score: number
          started_at: string
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          completed_at?: string
          correct_count: number
          id?: string
          module_id: string
          passed: boolean
          score: number
          started_at?: string
          total_questions: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          correct_count?: number
          id?: string
          module_id?: string
          passed?: boolean
          score?: number
          started_at?: string
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_attempts_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_modules: {
        Row: {
          accent_color: string | null
          created_at: string
          estimated_minutes: number
          id: string
          kicker: string | null
          learning_goal: string
          module_number: number
          order_index: number
          pass_threshold: number
          slide_ids: string[]
          specialty: string | null
          title: string
          track: string
          updated_at: string
          week_number: number | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          created_at?: string
          estimated_minutes?: number
          id: string
          kicker?: string | null
          learning_goal: string
          module_number: number
          order_index: number
          pass_threshold?: number
          slide_ids?: string[]
          specialty?: string | null
          title: string
          track?: string
          updated_at?: string
          week_number?: number | null
        }
        Update: {
          accent_color?: string | null
          created_at?: string
          estimated_minutes?: number
          id?: string
          kicker?: string | null
          learning_goal?: string
          module_number?: number
          order_index?: number
          pass_threshold?: number
          slide_ids?: string[]
          specialty?: string | null
          title?: string
          track?: string
          updated_at?: string
          week_number?: number | null
        }
        Relationships: []
      }
      academy_questions: {
        Row: {
          correct_key: string
          created_at: string
          explanation: string
          id: string
          module_id: string
          options: NonNullable<Json>
          order_index: number
          prompt: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_key: string
          created_at?: string
          explanation?: string
          id?: string
          module_id: string
          options: NonNullable<Json>
          order_index?: number
          prompt: string
          updated_at?: string
        }
        Update: {
          correct_key?: string
          created_at?: string
          explanation?: string
          id?: string
          module_id?: string
          options?: NonNullable<Json>
          order_index?: number
          prompt?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_comments: {
        Row: {
          asset_id: string
          body: string
          created_at: string
          id: string
          resolved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          body: string
          created_at?: string
          id?: string
          resolved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          asset_id?: string
          body?: string
          created_at?: string
          id?: string
          resolved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_comments_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      assets: {
        Row: {
          body: string
          body_json: NonNullable<Json>
          brief_id: string | null
          content_item_id: string
          created_at: string
          created_by: string | null
          generation_prompt: string
          id: string
          model: string
          score_band: string | null
          score_total: number | null
          scores: NonNullable<Json>
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          body?: string
          body_json?: NonNullable<Json>
          brief_id?: string | null
          content_item_id: string
          created_at?: string
          created_by?: string | null
          generation_prompt?: string
          id?: string
          model?: string
          score_band?: string | null
          score_total?: number | null
          scores?: NonNullable<Json>
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          body?: string
          body_json?: NonNullable<Json>
          brief_id?: string | null
          content_item_id?: string
          created_at?: string
          created_by?: string | null
          generation_prompt?: string
          id?: string
          model?: string
          score_band?: string | null
          score_total?: number | null
          scores?: NonNullable<Json>
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "assets_brief_id_fkey"
            columns: ["brief_id"]
            isOneToOne: false
            referencedRelation: "briefs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_content_item_id_fkey"
            columns: ["content_item_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      brief_jobs: {
        Row: {
          created_at: string
          created_by: string
          errors: NonNullable<Json>
          failed: number
          filters: NonNullable<Json>
          finished_at: string | null
          id: string
          skipped: number
          started_at: string | null
          status: string
          succeeded: number
          total: number
          updated_at: string
          voice: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          errors?: NonNullable<Json>
          failed?: number
          filters?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          skipped?: number
          started_at?: string | null
          status?: string
          succeeded?: number
          total?: number
          updated_at?: string
          voice?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          errors?: NonNullable<Json>
          failed?: number
          filters?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          skipped?: number
          started_at?: string | null
          status?: string
          succeeded?: number
          total?: number
          updated_at?: string
          voice?: string
        }
        Relationships: []
      }
      briefs: {
        Row: {
          alt_titles: NonNullable<Json>
          angle: string
          approved_at: string | null
          approved_by: string | null
          audience: string
          content_item_id: string
          core_insight: string
          created_at: string
          created_by: string | null
          cta: string
          distribution: NonNullable<Json>
          format: string
          id: string
          key_message: string
          length: string
          objective: string
          outline: NonNullable<Json>
          playbook_snapshot: NonNullable<Json>
          proof_points: NonNullable<Json>
          reference_links: NonNullable<Json>
          sources: NonNullable<Json>
          spine_beats: NonNullable<Json>
          status: string
          success_metric: string
          takeaways: NonNullable<Json>
          tone: string
          updated_at: string
          voice: string
        }
        ComputedFields: never
        Insert: {
          alt_titles?: NonNullable<Json>
          angle?: string
          approved_at?: string | null
          approved_by?: string | null
          audience?: string
          content_item_id: string
          core_insight?: string
          created_at?: string
          created_by?: string | null
          cta?: string
          distribution?: NonNullable<Json>
          format?: string
          id?: string
          key_message?: string
          length?: string
          objective?: string
          outline?: NonNullable<Json>
          playbook_snapshot?: NonNullable<Json>
          proof_points?: NonNullable<Json>
          reference_links?: NonNullable<Json>
          sources?: NonNullable<Json>
          spine_beats?: NonNullable<Json>
          status?: string
          success_metric?: string
          takeaways?: NonNullable<Json>
          tone?: string
          updated_at?: string
          voice?: string
        }
        Update: {
          alt_titles?: NonNullable<Json>
          angle?: string
          approved_at?: string | null
          approved_by?: string | null
          audience?: string
          content_item_id?: string
          core_insight?: string
          created_at?: string
          created_by?: string | null
          cta?: string
          distribution?: NonNullable<Json>
          format?: string
          id?: string
          key_message?: string
          length?: string
          objective?: string
          outline?: NonNullable<Json>
          playbook_snapshot?: NonNullable<Json>
          proof_points?: NonNullable<Json>
          reference_links?: NonNullable<Json>
          sources?: NonNullable<Json>
          spine_beats?: NonNullable<Json>
          status?: string
          success_metric?: string
          takeaways?: NonNullable<Json>
          tone?: string
          updated_at?: string
          voice?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefs_content_item_id_fkey"
            columns: ["content_item_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_items: {
        Row: {
          asset_type: string
          channel: string
          created_at: string
          created_by: string | null
          due_date: string | null
          id: string
          notes: string
          owner_id: string | null
          persona: string
          pillar_id: string | null
          quarter: string
          status: string
          target_week: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          channel?: string
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          notes?: string
          owner_id?: string | null
          persona?: string
          pillar_id?: string | null
          quarter: string
          status?: string
          target_week?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          asset_type?: string
          channel?: string
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          notes?: string
          owner_id?: string | null
          persona?: string
          pillar_id?: string | null
          quarter?: string
          status?: string
          target_week?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_items_pillar_id_fkey"
            columns: ["pillar_id"]
            isOneToOne: false
            referencedRelation: "content_pillars"
            referencedColumns: ["id"]
          },
        ]
      }
      content_pillars: {
        Row: {
          color: string
          created_at: string
          created_by: string | null
          description: string
          id: string
          name: string
          order_index: number
          quarter: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          name: string
          order_index?: number
          quarter: string
          slug: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          name?: string
          order_index?: number
          quarter?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      page_views: {
        Row: {
          deck_id: string | null
          duration_ms: number | null
          id: string
          route: string
          session_id: string | null
          user_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          deck_id?: string | null
          duration_ms?: number | null
          id?: string
          route: string
          session_id?: string | null
          user_id: string
          viewed_at?: string
        }
        Update: {
          deck_id?: string | null
          duration_ms?: number | null
          id?: string
          route?: string
          session_id?: string | null
          user_id?: string
          viewed_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_color: string
          created_at: string
          display_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_color?: string
          created_at?: string
          display_name?: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_color?: string
          created_at?: string
          display_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      slide_comments: {
        Row: {
          body: string
          created_at: string
          deck_id: string
          id: string
          parent_id: string | null
          resolved: boolean
          slide_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          deck_id: string
          id?: string
          parent_id?: string | null
          resolved?: boolean
          slide_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          deck_id?: string
          id?: string
          parent_id?: string | null
          resolved?: boolean
          slide_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "slide_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "slide_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slide_comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      academy_progress_per_user: {
        Row: {
          attempts: number | null
          best_score: number | null
          last_attempt_at: string | null
          module_id: string | null
          passed: boolean | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "academy_attempts_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      get_module_quiz: {
        Args: { _module_id: string }
        Returns: {
          id: string
          options: Json
          order_index: number
          prompt: string
        }[]
      }
      get_user_activity_detail: {
        Args: { _user_id: string }
        Returns: {
          attempts: Json
          comments: Json
          deck_counts: Json
          page_views: Json
        }[]
      }
      get_user_activity_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          academy_avg_score: number
          academy_last_attempt: string
          academy_modules_passed: number
          avatar_color: string
          comments_total: number
          created_at: string
          decks_visited: number
          display_name: string
          email: string
          last_comment_at: string
          last_page_view: string
          last_sign_in_at: string
          page_views_total: number
          sign_in_count: number
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      submit_quiz_attempt: {
        Args: { _answers: Json; _module_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "owner" | "reviewer" | "editor"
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
      app_role: ["owner", "reviewer", "editor"],
    },
  },
} as const
