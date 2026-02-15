export interface SearchSubCategoryResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    sub_categories: SubCategory[];
  };
}

export interface SubCategory {
  id: number;
  category_id: number;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  featured_image: string;
  icon: string;
}
