export interface SubCategoryResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    category: Category;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  is_quote_request_enabled: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  featured_image: string;
  icon: string;
  sub_categories: SubCategory[];
}

export interface SubCategory {
  id: number;
  category_id: number;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string | null;
  updated_at: string;
  deleted_at: string | null;
  featured_image: string;
  icon: string;
}
