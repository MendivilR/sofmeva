
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "about_photos": {
                  Row: {
                    "alt_en": string | null,"alt_es": string | null,"caption_en": string | null,"caption_es": string | null,"id": string,"image_path": string,"is_placeholder": boolean,"published": boolean,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "alt_en"?: string | null,"alt_es"?: string | null,"caption_en"?: string | null,"caption_es"?: string | null,"id"?: string,"image_path": string,"is_placeholder"?: boolean,"published"?: boolean,"sort_order"?: number
                  }
                  Update: {
                    "alt_en"?: string | null,"alt_es"?: string | null,"caption_en"?: string | null,"caption_es"?: string | null,"id"?: string,"image_path"?: string,"is_placeholder"?: boolean,"published"?: boolean,"sort_order"?: number
                  }
                  Relationships: [

                  ]
                },"admins": {
                  Row: {
                    "user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "user_id": string
                  }
                  Update: {
                    "user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"brand_logos": {
                  Row: {
                    "id": string,"is_placeholder": boolean,"logo_path": string,"name": string,"published": boolean,"sort_order": number,"url": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"is_placeholder"?: boolean,"logo_path": string,"name": string,"published"?: boolean,"sort_order"?: number,"url"?: string | null
                  }
                  Update: {
                    "id"?: string,"is_placeholder"?: boolean,"logo_path"?: string,"name"?: string,"published"?: boolean,"sort_order"?: number,"url"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"categories": {
                  Row: {
                    "id": string,"name_en": string,"name_es": string | null,"slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"name_en": string,"name_es"?: string | null,"slug": string,"sort_order"?: number
                  }
                  Update: {
                    "id"?: string,"name_en"?: string,"name_es"?: string | null,"slug"?: string,"sort_order"?: number
                  }
                  Relationships: [
                    
                  ]
                },"messages": {
                  Row: {
                    "company": string | null,"created_at": string,"email": string,"email_sent": boolean,"id": string,"inquiry_type": string | null,"ip_hash": string | null,"locale": string | null,"message": string,"name": string,"services": (string)[],"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "company"?: string | null,"created_at"?: string,"email": string,"email_sent"?: boolean,"id"?: string,"inquiry_type"?: string | null,"ip_hash"?: string | null,"locale"?: string | null,"message": string,"name": string,"services"?: (string)[],"status"?: string
                  }
                  Update: {
                    "company"?: string | null,"created_at"?: string,"email"?: string,"email_sent"?: boolean,"id"?: string,"inquiry_type"?: string | null,"ip_hash"?: string | null,"locale"?: string | null,"message"?: string,"name"?: string,"services"?: (string)[],"status"?: string
                  }
                  Relationships: [
                    
                  ]
                },"project_media": {
                  Row: {
                    "alt_en": string | null,"alt_es": string | null,"aspect": string | null,"caption_en": string | null,"caption_es": string | null,"embed_url": string | null,"id": string,"kind": string,"poster_path": string | null,"project_id": string,"sort_order": number,"storage_path": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "alt_en"?: string | null,"alt_es"?: string | null,"aspect"?: string | null,"caption_en"?: string | null,"caption_es"?: string | null,"embed_url"?: string | null,"id"?: string,"kind": string,"poster_path"?: string | null,"project_id": string,"sort_order"?: number,"storage_path"?: string | null
                  }
                  Update: {
                    "alt_en"?: string | null,"alt_es"?: string | null,"aspect"?: string | null,"caption_en"?: string | null,"caption_es"?: string | null,"embed_url"?: string | null,"id"?: string,"kind"?: string,"poster_path"?: string | null,"project_id"?: string,"sort_order"?: number,"storage_path"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "project_media_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"projects": {
                  Row: {
                    "approach_en": string | null,"approach_es": string | null,"category_id": string | null,"challenge_en": string | null,"challenge_es": string | null,"client": string | null,"cover_aspect": string,"cover_image_path": string,"cover_video_path": string | null,"created_at": string,"featured": boolean,"id": string,"metrics": NonNullable<Json>,"platforms": (string)[],"published": boolean,"results_en": string | null,"results_es": string | null,"role_en": string | null,"role_es": string | null,"seo_description_en": string | null,"seo_description_es": string | null,"slug": string,"sort_order": number,"summary_en": string,"summary_es": string | null,"title_en": string,"title_es": string | null,"tools": (string)[],"updated_at": string,"year": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "approach_en"?: string | null,"approach_es"?: string | null,"category_id"?: string | null,"challenge_en"?: string | null,"challenge_es"?: string | null,"client"?: string | null,"cover_aspect"?: string,"cover_image_path": string,"cover_video_path"?: string | null,"created_at"?: string,"featured"?: boolean,"id"?: string,"metrics"?: NonNullable<Json>,"platforms"?: (string)[],"published"?: boolean,"results_en"?: string | null,"results_es"?: string | null,"role_en"?: string | null,"role_es"?: string | null,"seo_description_en"?: string | null,"seo_description_es"?: string | null,"slug": string,"sort_order"?: number,"summary_en": string,"summary_es"?: string | null,"title_en": string,"title_es"?: string | null,"tools"?: (string)[],"updated_at"?: string,"year"?: number | null
                  }
                  Update: {
                    "approach_en"?: string | null,"approach_es"?: string | null,"category_id"?: string | null,"challenge_en"?: string | null,"challenge_es"?: string | null,"client"?: string | null,"cover_aspect"?: string,"cover_image_path"?: string,"cover_video_path"?: string | null,"created_at"?: string,"featured"?: boolean,"id"?: string,"metrics"?: NonNullable<Json>,"platforms"?: (string)[],"published"?: boolean,"results_en"?: string | null,"results_es"?: string | null,"role_en"?: string | null,"role_es"?: string | null,"seo_description_en"?: string | null,"seo_description_es"?: string | null,"slug"?: string,"sort_order"?: number,"summary_en"?: string,"summary_es"?: string | null,"title_en"?: string,"title_es"?: string | null,"tools"?: (string)[],"updated_at"?: string,"year"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "projects_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "categories"
      referencedColumns: ["id"]
    }
                  ]
                },"reels": {
                  Row: {
                    "caption_en": string | null,"caption_es": string | null,"id": string,"in_hero": boolean,"is_placeholder": boolean,"platform": string,"post_url": string | null,"poster_path": string,"published": boolean,"sort_order": number,"video_path": string,"views": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "caption_en"?: string | null,"caption_es"?: string | null,"id"?: string,"in_hero"?: boolean,"is_placeholder"?: boolean,"platform": string,"post_url"?: string | null,"poster_path": string,"published"?: boolean,"sort_order"?: number,"video_path": string,"views"?: string | null
                  }
                  Update: {
                    "caption_en"?: string | null,"caption_es"?: string | null,"id"?: string,"in_hero"?: boolean,"is_placeholder"?: boolean,"platform"?: string,"post_url"?: string | null,"poster_path"?: string,"published"?: boolean,"sort_order"?: number,"video_path"?: string,"views"?: string | null
                  }
                  Relationships: [

                  ]
                },"services": {
                  Row: {
                    "deliverables_en": (string)[],"deliverables_es": (string)[],"description_en": string,"description_es": string | null,"id": string,"preview_poster_path": string | null,"preview_video_path": string | null,"published": boolean,"slug": string,"sort_order": number,"title_en": string,"title_es": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "deliverables_en"?: (string)[],"deliverables_es"?: (string)[],"description_en": string,"description_es"?: string | null,"id"?: string,"preview_poster_path"?: string | null,"preview_video_path"?: string | null,"published"?: boolean,"slug": string,"sort_order"?: number,"title_en": string,"title_es"?: string | null
                  }
                  Update: {
                    "deliverables_en"?: (string)[],"deliverables_es"?: (string)[],"description_en"?: string,"description_es"?: string | null,"id"?: string,"preview_poster_path"?: string | null,"preview_video_path"?: string | null,"published"?: boolean,"slug"?: string,"sort_order"?: number,"title_en"?: string,"title_es"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"site_settings": {
                  Row: {
                    "about_photo_path": string | null,"available_for_projects": boolean,"available_for_work": boolean,"cal_link": string | null,"contact_email": string,"hero_poster_path": string | null,"hero_video_path": string | null,"id": number,"instagram_url": string | null,"intro_poster_path": string | null,"intro_video_path": string | null,"linkedin_url": string | null,"resume_path": string | null,"sms_number": string | null,"tiktok_url": string | null,"updated_at": string,"whatsapp_number": string | null,"youtube_url": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "about_photo_path"?: string | null,"available_for_projects"?: boolean,"available_for_work"?: boolean,"cal_link"?: string | null,"contact_email": string,"hero_poster_path"?: string | null,"hero_video_path"?: string | null,"id"?: number,"instagram_url"?: string | null,"intro_poster_path"?: string | null,"intro_video_path"?: string | null,"linkedin_url"?: string | null,"resume_path"?: string | null,"sms_number"?: string | null,"tiktok_url"?: string | null,"updated_at"?: string,"whatsapp_number"?: string | null,"youtube_url"?: string | null
                  }
                  Update: {
                    "about_photo_path"?: string | null,"available_for_projects"?: boolean,"available_for_work"?: boolean,"cal_link"?: string | null,"contact_email"?: string,"hero_poster_path"?: string | null,"hero_video_path"?: string | null,"id"?: number,"instagram_url"?: string | null,"intro_poster_path"?: string | null,"intro_video_path"?: string | null,"linkedin_url"?: string | null,"resume_path"?: string | null,"sms_number"?: string | null,"tiktok_url"?: string | null,"updated_at"?: string,"whatsapp_number"?: string | null,"youtube_url"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"stats": {
                  Row: {
                    "id": string,"label_en": string,"label_es": string | null,"published": boolean,"sort_order": number,"value": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"label_en": string,"label_es"?: string | null,"published"?: boolean,"sort_order"?: number,"value": string
                  }
                  Update: {
                    "id"?: string,"label_en"?: string,"label_es"?: string | null,"published"?: boolean,"sort_order"?: number,"value"?: string
                  }
                  Relationships: [
                    
                  ]
                },"testimonials": {
                  Row: {
                    "author_name": string,"author_role": string | null,"avatar_path": string | null,"company": string | null,"id": string,"is_placeholder": boolean,"published": boolean,"quote_en": string,"quote_es": string | null,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "author_name": string,"author_role"?: string | null,"avatar_path"?: string | null,"company"?: string | null,"id"?: string,"is_placeholder"?: boolean,"published"?: boolean,"quote_en": string,"quote_es"?: string | null,"sort_order"?: number
                  }
                  Update: {
                    "author_name"?: string,"author_role"?: string | null,"avatar_path"?: string | null,"company"?: string | null,"id"?: string,"is_placeholder"?: boolean,"published"?: boolean,"quote_en"?: string,"quote_es"?: string | null,"sort_order"?: number
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "is_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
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

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            
          }
        }
} as const
