export interface LoginResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface User {
  id: number;
  wp_user_id: number | null;
  clerk_id: number | null;
  id_number: string;
  local_government_id: number | null;
  city_id: number | null;
  state_id: number | null;
  username: string | null;
  first_name: string;
  last_name: string;
  email: string;
  language: string | null;
  phone: string | null;
  email_verified_at: string | null;
  enable_two_factor_by_sms: boolean;
  enable_two_factor_by_phone: boolean;
  about: string | null;
  is_blocked: boolean;
  average_rating: number;
  website: string | null;
  address: string | null;
  referee_id: number | null;
  created_at: string;
  updated_at: string;
  deactivated_at: string | null;
  deleted_at: string | null;
  profile_picture: string;
}

export interface SubCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  featured_image: string | null;
  icon: string | null;
}

// export interface BusinessFormData {
//   name: string | null;
//   category_id: string | null;
//   sub_categories_0: string | null;
//   business_type_id: string | null;
//   profile: string | null;
//   businessLogo: string | null;
//   state: string | null;
//   city: string | null;
//   localGovernment: string | null;
//   businessAddress: string | null;
//   businessAddress_2: string | null;
//   phoneNumber: string | null;
//   businessEmail: string | null;
//   businessGallery: string[] | null;
//   weeklyHours: any | null; // replace `any` with a proper type if you have a defined structure for `initialHours`
// }

export interface BusinessFormData {
  name: string | null;
  category_id: string | number;
  sub_categories_0: string | number;
  business_type_id: string | number;
  profile: string | null;
  businessLogo: string | null;
  state: string | null;
  city: string | null;
  localGovernment: string | null;
  businessAddress: string | null;
  businessAddress_2: string | null;
  phoneNumber: string | null;
  businessEmail: string | null;
  businessGallery: string | null;
  weeklyHours: string | null;
}

export interface requestFormData {
  expertise: string;
  description: string;
  category_id: string;
  sub_categories_0: string;
  start_date: string;
  end_date: string;
  budget: string;
  location: string;
}




export const mockToken= "jsdhgjdhujhfkjofeheuybjfoipdickhdsuyhjsjdohjidh"
export const mockUsers: User = {
  id: 1,
  wp_user_id: null,
  clerk_id: null,
  id_number: "NG-48292013",
  local_government_id: 12,
  city_id: 5,
  state_id: 25,
  username: "martins_dev",
  first_name: "Martins",
  last_name: "Chukwuma",
  email: "martins@example.com",
  language: "en",
  phone: "+2348012345678",
  email_verified_at: "2025-12-01T10:22:14.000000Z",
  enable_two_factor_by_sms: true,
  enable_two_factor_by_phone: false,
  about: "Mobile and web software engineer passionate about scalable apps.",
  is_blocked: false,
  average_rating: 4.7,
  website: "https://martins.dev",
  address: "Lekki Phase 1, Lagos",
  referee_id: null,
  created_at: "2025-01-15T08:30:00.000000Z",
  updated_at: "2025-02-10T12:45:00.000000Z",
  deactivated_at: null,
  deleted_at: null,
  profile_picture:
    "https://randomuser.me/api/portraits/men/32.jpg",
};
