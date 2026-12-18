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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_pin_attempts: {
        Row: {
          attempted_at: string
          id: string
          ip_hash: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: string
          ip_hash: string
        }
        Update: {
          attempted_at?: string
          id?: string
          ip_hash?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          address: string | null
          category: string
          category_label: NonNullable<Json>
          created_at: string
          customer_name: string
          date: string
          doctor_id: string
          doctor_name: NonNullable<Json>
          id: string
          legacy_creator_id: string | null
          location: string
          notes: string | null
          pet_age: string | null
          pet_gender: string | null
          pet_name: string
          pet_type: string
          phone: string
          price: number | null
          price_type: string | null
          ref: string
          service_id: string
          service_name: NonNullable<Json>
          source: string | null
          status: string
          time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          category: string
          category_label: NonNullable<Json>
          created_at?: string
          customer_name: string
          date: string
          doctor_id: string
          doctor_name: NonNullable<Json>
          id?: string
          legacy_creator_id?: string | null
          location?: string
          notes?: string | null
          pet_age?: string | null
          pet_gender?: string | null
          pet_name: string
          pet_type?: string
          phone: string
          price?: number | null
          price_type?: string | null
          ref: string
          service_id: string
          service_name: NonNullable<Json>
          source?: string | null
          status?: string
          time: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          category?: string
          category_label?: NonNullable<Json>
          created_at?: string
          customer_name?: string
          date?: string
          doctor_id?: string
          doctor_name?: NonNullable<Json>
          id?: string
          legacy_creator_id?: string | null
          location?: string
          notes?: string | null
          pet_age?: string | null
          pet_gender?: string | null
          pet_name?: string
          pet_type?: string
          phone?: string
          price?: number | null
          price_type?: string | null
          ref?: string
          service_id?: string
          service_name?: NonNullable<Json>
          source?: string | null
          status?: string
          time?: string
          updated_at?: string
        }
        Relationships: []
      }
      clinic_offers: {
        Row: {
          category: string
          description_ar: string
          description_en: string
          expires_at: string
          id: string
          title_ar: string
          title_en: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          description_ar?: string
          description_en?: string
          expires_at: string
          id?: string
          title_ar: string
          title_en: string
        }
        Update: {
          category?: string
          description_ar?: string
          description_en?: string
          expires_at?: string
          id?: string
          title_ar?: string
          title_en?: string
        }
        Relationships: []
      }
      med_orders: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          lang: string
          legacy_creator_id: string | null
          medicine_id: string
          medicine_name: NonNullable<Json>
          phone: string
          price: number | null
          price_label: string | null
          qty: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          id?: string
          lang?: string
          legacy_creator_id?: string | null
          medicine_id: string
          medicine_name: NonNullable<Json>
          phone: string
          price?: number | null
          price_label?: string | null
          qty?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          lang?: string
          legacy_creator_id?: string | null
          medicine_id?: string
          medicine_name?: NonNullable<Json>
          phone?: string
          price?: number | null
          price_label?: string | null
          qty?: number
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          due_date: string
          id: string
          is_read: boolean
          pet_name: string
          user_id: string
          user_language: string
          vaccination_id: string | null
          vaccination_type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          due_date: string
          id?: string
          is_read?: boolean
          pet_name: string
          user_id: string
          user_language: string
          vaccination_id?: string | null
          vaccination_type: string
        }
        Update: {
          body?: string
          created_at?: string
          due_date?: string
          id?: string
          is_read?: boolean
          pet_name?: string
          user_id?: string
          user_language?: string
          vaccination_id?: string | null
          vaccination_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_vaccination_id_fkey"
            columns: ["vaccination_id"]
            isOneToOne: false
            referencedRelation: "vaccinations"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          created_at: string
          delivery_fee: number
          delivery_region: string
          email: string
          facebook_profile: string
          full_name: string
          id: string
          items: NonNullable<Json>
          status: string
          total: number
          user_id: string
          user_language: string
          whatsapp_number: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          delivery_fee?: number
          delivery_region?: string
          email: string
          facebook_profile: string
          full_name: string
          id?: string
          items: NonNullable<Json>
          status?: string
          total: number
          user_id?: string
          user_language?: string
          whatsapp_number: string
        }
        Update: {
          address?: string
          created_at?: string
          delivery_fee?: number
          delivery_region?: string
          email?: string
          facebook_profile?: string
          full_name?: string
          id?: string
          items?: NonNullable<Json>
          status?: string
          total?: number
          user_id?: string
          user_language?: string
          whatsapp_number?: string
        }
        Relationships: []
      }
      pet_reports: {
        Row: {
          color: string
          consent: boolean
          created_at: string
          date: string
          description: string
          gender: string
          id: string
          location: string
          pet_name: string
          pet_type: string
          phone: string
          photo_url: string | null
          reward: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color: string
          consent: boolean
          created_at?: string
          date: string
          description: string
          gender?: string
          id?: string
          location: string
          pet_name?: string
          pet_type: string
          phone: string
          photo_url?: string | null
          reward?: string
          status: string
          user_id?: string
        }
        Update: {
          color?: string
          consent?: boolean
          created_at?: string
          date?: string
          description?: string
          gender?: string
          id?: string
          location?: string
          pet_name?: string
          pet_type?: string
          phone?: string
          photo_url?: string | null
          reward?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      pets: {
        Row: {
          age: string | null
          breed: string | null
          created_at: string
          gender: string | null
          id: string
          name: string
          notes: string | null
          photo_path: string | null
          type: string
          updated_at: string
          user_id: string | null
          weight: string | null
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          breed?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          name: string
          notes?: string | null
          photo_path?: string | null
          type?: string
          updated_at?: string
          user_id?: string | null
          weight?: string | null
        }
        Update: {
          age?: string | null
          breed?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          name?: string
          notes?: string | null
          photo_path?: string | null
          type?: string
          updated_at?: string
          user_id?: string | null
          weight?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          consultation_only: boolean
          id: string
          is_active: boolean
          name_ar: string
          name_en: string
          photo_url: string | null
          price: number
          published_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          consultation_only?: boolean
          id: string
          is_active?: boolean
          name_ar: string
          name_en: string
          photo_url?: string | null
          price: number
          published_at?: string
        }
        Update: {
          category?: string
          consultation_only?: boolean
          id?: string
          is_active?: boolean
          name_ar?: string
          name_en?: string
          photo_url?: string | null
          price?: number
          published_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          user_language: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          id: string
          user_language?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          user_language?: string
        }
        Relationships: []
      }
      service_prices: {
        Row: {
          price: number
          service_id: string
          starting_from: boolean
        }
        ComputedFields: never
        Insert: {
          price: number
          service_id: string
          starting_from?: boolean
        }
        Update: {
          price?: number
          service_id?: string
          starting_from?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vaccinations: {
        Row: {
          created_at: string
          date: string
          id: string
          next_date: string | null
          notes: string | null
          pet_id: string | null
          pet_name: string | null
          recorded_by: string | null
          updated_at: string
          vaccination_type: string | null
          vaccine_id: string | null
          vaccine_name: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          next_date?: string | null
          notes?: string | null
          pet_id?: string | null
          pet_name?: string | null
          recorded_by?: string | null
          updated_at?: string
          vaccination_type?: string | null
          vaccine_id?: string | null
          vaccine_name?: Json | null
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          next_date?: string | null
          notes?: string | null
          pet_id?: string | null
          pet_name?: string | null
          recorded_by?: string | null
          updated_at?: string
          vaccination_type?: string | null
          vaccine_id?: string | null
          vaccine_name?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "vaccinations_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_due_notifications: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_clinician: { Args: Record<PropertyKey, never>; Returns: boolean }
      peta_reminder_body: {
        Args: { _date: string; _lang: string; _pet: string; _type: string }
        Returns: string
      }
      place_delivery_order: {
        Args: {
          _address: string
          _email: string
          _facebook: string
          _items: Json
          _language: string
          _name: string
          _phone: string
          _region: string
        }
        Returns: string
      }
      place_store_order: {
        Args: {
          _address: string
          _email: string
          _facebook: string
          _items: Json
          _language: string
          _name: string
          _phone: string
        }
        Returns: string
      }
      refresh_my_notifications: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "vet" | "user"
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
      app_role: ["admin", "vet", "user"],
    },
  },
} as const
