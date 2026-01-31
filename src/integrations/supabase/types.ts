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
      career_submissions_log: {
        Row: {
          area_of_interest: string
          candidate_email: string
          candidate_name: string
          candidate_phone: string
          created_at: string | null
          error_message: string | null
          id: string
          ip_address: string | null
          message: string | null
          resume_filename: string
          resume_path: string
          status: string | null
          user_agent: string | null
        }
        Insert: {
          area_of_interest: string
          candidate_email: string
          candidate_name: string
          candidate_phone: string
          created_at?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          resume_filename: string
          resume_path: string
          status?: string | null
          user_agent?: string | null
        }
        Update: {
          area_of_interest?: string
          candidate_email?: string
          candidate_name?: string
          candidate_phone?: string
          created_at?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          resume_filename?: string
          resume_path?: string
          status?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      contact_submissions_log: {
        Row: {
          created_at: string | null
          error_message: string | null
          id: string
          ip_address: string | null
          message: string
          sender_company: string | null
          sender_email: string
          sender_name: string
          sender_phone: string | null
          status: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          message: string
          sender_company?: string | null
          sender_email: string
          sender_name: string
          sender_phone?: string | null
          status?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          message?: string
          sender_company?: string | null
          sender_email?: string
          sender_name?: string
          sender_phone?: string | null
          status?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      portfolio: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          description_translations: Json | null
          id: string
          image_url: string | null
          is_active: boolean | null
          link: string | null
          order_position: number | null
          title: string
          title_translations: Json | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          description_translations?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link?: string | null
          order_position?: number | null
          title: string
          title_translations?: Json | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          description_translations?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link?: string | null
          order_position?: number | null
          title?: string
          title_translations?: Json | null
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          created_at: string | null
          description: string | null
          description_translations: Json | null
          icon_name: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name: string
          name_translations: Json | null
          order_position: number | null
          parent_id: string | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          description_translations?: Json | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: string
          name_translations?: Json | null
          order_position?: number | null
          parent_id?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          description_translations?: Json | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          name_translations?: Json | null
          order_position?: number | null
          parent_id?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string | null
          features: string[] | null
          features_translations: Json | null
          full_description: string | null
          full_description_translations: Json | null
          gallery_images: string[] | null
          hero_image_url: string | null
          id: string
          is_active: boolean | null
          meta_description: string | null
          meta_title: string | null
          name: string
          name_translations: Json | null
          optionals: string[] | null
          optionals_translations: Json | null
          order_position: number | null
          short_description: string | null
          short_description_translations: Json | null
          slug: string
          specification_models: string[] | null
          specification_models_translations: Json | null
          specifications: Json | null
          specifications_translations: Json | null
          updated_at: string | null
          video_urls: string[] | null
        }
        Insert: {
          category_id?: string | null
          created_at?: string | null
          features?: string[] | null
          features_translations?: Json | null
          full_description?: string | null
          full_description_translations?: Json | null
          gallery_images?: string[] | null
          hero_image_url?: string | null
          id?: string
          is_active?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          name_translations?: Json | null
          optionals?: string[] | null
          optionals_translations?: Json | null
          order_position?: number | null
          short_description?: string | null
          short_description_translations?: Json | null
          slug: string
          specification_models?: string[] | null
          specification_models_translations?: Json | null
          specifications?: Json | null
          specifications_translations?: Json | null
          updated_at?: string | null
          video_urls?: string[] | null
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          features?: string[] | null
          features_translations?: Json | null
          full_description?: string | null
          full_description_translations?: Json | null
          gallery_images?: string[] | null
          hero_image_url?: string | null
          id?: string
          is_active?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          name_translations?: Json | null
          optionals?: string[] | null
          optionals_translations?: Json | null
          order_position?: number | null
          short_description?: string | null
          short_description_translations?: Json | null
          slug?: string
          specification_models?: string[] | null
          specification_models_translations?: Json | null
          specifications?: Json | null
          specifications_translations?: Json | null
          updated_at?: string | null
          video_urls?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          created_at: string | null
          endpoint: string
          id: string
          identifier: string
          request_count: number | null
          window_start: string | null
        }
        Insert: {
          created_at?: string | null
          endpoint: string
          id?: string
          identifier: string
          request_count?: number | null
          window_start?: string | null
        }
        Update: {
          created_at?: string | null
          endpoint?: string
          id?: string
          identifier?: string
          request_count?: number | null
          window_start?: string | null
        }
        Relationships: []
      }
      site_content: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          value: string
          value_translations: Json | null
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          value: string
          value_translations?: Json | null
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          value?: string
          value_translations?: Json | null
        }
        Relationships: []
      }
      site_menus: {
        Row: {
          created_at: string | null
          icon_name: string | null
          id: string
          is_visible: boolean | null
          label: string
          label_translations: Json | null
          menu_type: string
          order_position: number | null
          parent_id: string | null
          url: string
        }
        Insert: {
          created_at?: string | null
          icon_name?: string | null
          id?: string
          is_visible?: boolean | null
          label: string
          label_translations?: Json | null
          menu_type?: string
          order_position?: number | null
          parent_id?: string | null
          url: string
        }
        Update: {
          created_at?: string | null
          icon_name?: string | null
          id?: string
          is_visible?: boolean | null
          label?: string
          label_translations?: Json | null
          menu_type?: string
          order_position?: number | null
          parent_id?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_menus_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "site_menus"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "user"],
    },
  },
} as const
