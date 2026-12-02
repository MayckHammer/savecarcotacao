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
      attendants: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          phone: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          phone: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          phone?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_sheet: {
        Row: {
          campanha: string
          canal: string
          consultora: string
          created_at: string
          data_lead: string
          deleted_at: string | null
          id: string
          modelo_ano: string
          nome: string
          observacoes: string
          origem_ref: string | null
          status: string
          telefone: string
          tipo_veiculo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campanha?: string
          canal?: string
          consultora?: string
          created_at?: string
          data_lead?: string
          deleted_at?: string | null
          id?: string
          modelo_ano?: string
          nome?: string
          observacoes?: string
          origem_ref?: string | null
          status?: string
          telefone?: string
          tipo_veiculo?: string
          updated_at?: string
        }
        Update: {
          campanha?: string
          canal?: string
          consultora?: string
          created_at?: string
          data_lead?: string
          deleted_at?: string | null
          id?: string
          modelo_ano?: string
          nome?: string
          observacoes?: string
          origem_ref?: string | null
          status?: string
          telefone?: string
          tipo_veiculo?: string
          updated_at?: string
        }
        Relationships: []
      }
      partial_leads: {
        Row: {
          attendant_slug: string | null
          converted: boolean
          created_at: string
          email: string | null
          id: string
          lgpd_consent: boolean
          name: string | null
          phone: string
          session_id: string
          updated_at: string
          vehicle_info: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          attendant_slug?: string | null
          converted?: boolean
          created_at?: string
          email?: string | null
          id?: string
          lgpd_consent?: boolean
          name?: string | null
          phone: string
          session_id: string
          updated_at?: string
          vehicle_info?: NonNullable<Json>
        }
        Update: {
          attendant_slug?: string | null
          converted?: boolean
          created_at?: string
          email?: string | null
          id?: string
          lgpd_consent?: boolean
          name?: string | null
          phone?: string
          session_id?: string
          updated_at?: string
          vehicle_info?: NonNullable<Json>
        }
        Relationships: []
      }
      quotes: {
        Row: {
          address_data: NonNullable<Json>
          attendant_slug: string | null
          created_at: string
          crm_error: string | null
          crm_quotation_code: string | null
          crm_quotation_id: number | null
          crm_submitted: boolean
          id: string
          inspection_link: string | null
          inspection_status: string
          last_crm_sync_at: string | null
          personal_data: NonNullable<Json>
          plan_data: NonNullable<Json>
          session_id: string
          updated_at: string
          vehicle_data: NonNullable<Json>
          vehicle_type: string | null
        }
        ComputedFields: never
        Insert: {
          address_data?: NonNullable<Json>
          attendant_slug?: string | null
          created_at?: string
          crm_error?: string | null
          crm_quotation_code?: string | null
          crm_quotation_id?: number | null
          crm_submitted?: boolean
          id?: string
          inspection_link?: string | null
          inspection_status?: string
          last_crm_sync_at?: string | null
          personal_data?: NonNullable<Json>
          plan_data?: NonNullable<Json>
          session_id: string
          updated_at?: string
          vehicle_data?: NonNullable<Json>
          vehicle_type?: string | null
        }
        Update: {
          address_data?: NonNullable<Json>
          attendant_slug?: string | null
          created_at?: string
          crm_error?: string | null
          crm_quotation_code?: string | null
          crm_quotation_id?: number | null
          crm_submitted?: boolean
          id?: string
          inspection_link?: string | null
          inspection_status?: string
          last_crm_sync_at?: string | null
          personal_data?: NonNullable<Json>
          plan_data?: NonNullable<Json>
          session_id?: string
          updated_at?: string
          vehicle_data?: NonNullable<Json>
          vehicle_type?: string | null
        }
        Relationships: []
      }
      quotes_audit_log: {
        Row: {
          action: string
          actor_role: string | null
          created_at: string
          details: NonNullable<Json>
          function_name: string | null
          id: string
          ip_address: string | null
          quote_id: string | null
          session_id: string | null
          source: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_role?: string | null
          created_at?: string
          details?: NonNullable<Json>
          function_name?: string | null
          id?: string
          ip_address?: string | null
          quote_id?: string | null
          session_id?: string | null
          source: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_role?: string | null
          created_at?: string
          details?: NonNullable<Json>
          function_name?: string | null
          id?: string
          ip_address?: string | null
          quote_id?: string | null
          session_id?: string | null
          source?: string
          user_agent?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      log_quote_audit: {
        Args: {
          p_action: string
          p_details?: Json
          p_function_name?: string
          p_ip?: string
          p_quote_id?: string
          p_session_id?: string
          p_user_agent?: string
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
