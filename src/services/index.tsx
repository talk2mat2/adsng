import TokenStorage from '../helpers';
import { showToast } from '../helpers/toast';
import { ActiveSubscriptionResponse } from '../interfaces/activeSub';
import { QuoteRequest, QuoteRequestsResponse2 } from '../interfaces/quoteres';
import {
  QuoteRequestsResponse,
  ReferralStatsResponse,
} from '../interfaces/quoteResponse';
import { apiInstance } from './api';
import { serviceLiks } from './servicelinks';
import { QueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { Alert } from 'react-native';
import { QuoteRequestServiceProvidersResponse } from '../interfaces/quoteResponseProvider';
import { BusinessResponse } from '../interfaces/userBusiness';
import { SubCategoryResponse } from '../interfaces/subCategories';
import { SearchSubCategoryResponse } from '../interfaces/searchResponseSub';
import { LoginHistoryResponse } from '../interfaces/loginhistory';
import { NotificationsResponse } from '../interfaces/notifyResponse';
import { PrivacySettingsResponse } from '../interfaces/privacyResponse';
import { NotificationResponse2 } from '../interfaces/notifyResponse2';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useDispatch } from 'react-redux';
import { updateUser } from '../redux/reducers/usersSlice';
import { Address } from '../interfaces/locationsType';
import { ReferralCommissionsResponse } from '../interfaces/commision';
import { getDeviceHeaders } from '../helpers/metricsData';
import { env } from '../env';
import { TransferType } from '../interfaces/transferResponse';

export const useLoginMutation = () => [
  async (request: any): Promise<any> => {
    const deviceHeaders = await getDeviceHeaders('');
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.login,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
        ...deviceHeaders,
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useForgotPass = () => [
  async (request: any): Promise<any> => {
    const deviceHeaders = await getDeviceHeaders('');
    const data: any = await apiInstance.request({
      method: 'post',
      url: '/user/auth/password/forgot',
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
        ...deviceHeaders,
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useLogoutMutation = () => [
  async (request?: any): Promise<any> => {
    try {
      const response = await apiInstance.request({
        method: 'post',
        url: '/user/auth/logout',
        data: request,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60_000,
      });

      return response.data;
    } catch (error: any) {
      if (error?.isLogout) {
        return null;
      }

      // Optional: ignore 401 during logout
      if (error?.response?.status === 401) {
        return null;
      }

      // Otherwise rethrow
      throw error;
    }
  },
];

export const useTransferMutation = () => [
  async (request?: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: '/user/transfers/initiate',
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const usePaystackIntent = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: '/quote-request/generic/payment-intent/paystack',
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useQuoteMutation = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.sendQuoteRequest,
      data: request,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useLoginMutationGoogle = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.googleLogin,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useContactUsMutation = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.contactUs,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useSignupMutation = () => [
  async (request: any): Promise<any> => {
    const deviceHeaders = await getDeviceHeaders('');
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.signup,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
        ...deviceHeaders,
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useValidateAccountNumber = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: '/user/banks/verify',
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useCreateBusiness = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.createBusiness,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useUpdateBusiness = (businessId: string) => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.createBusiness + '/' + businessId,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useUpdateBusinessContact = (businessId: string) => [
  async (id: string, request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/contact/` + id,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useUpdateBusinesskyc = (businessId: string) => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/kyc`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useUpdateBusinessLocation = (businessId: string) => [
  async (id: string, request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/locations/` + id,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useGetBusinessCategories = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'get',
      url: serviceLiks.getBuscategories,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useGetSubScription = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'get',
      url: serviceLiks.getSubs,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export interface Plan {
  id: number;
  name: string;
  description: string;
  price_in_ngn: string;
  duration_in_days: number;
  is_active: boolean;
  number_of_quotes: number;
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
  deleted_at: string | null;
}

export const useGetSubs = () => {
  const [getSub] = useGetSubScription();

  const query = useQuery<any[], Error>({
    queryKey: ['business-subs'],
    queryFn: async () => {
      const response: { data: any } = await getSub({});
      return response?.data?.data?.quote_request_subscription_plans || [];
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    subs: (query?.data as Plan[]) || [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
};
export const useGetState = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'get',
      url: serviceLiks.getState,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  featured_image: string;
  icon: string;
}

interface ApiResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    categories: Category[];
  };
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

export const useBusinessCategories = () => {
  const [getBusinessCategories] = useGetBusinessCategories();

  const query = useQuery<Category[], Error>({
    queryKey: ['business-categories'],
    queryFn: async () => {
      const response: { data: ApiResponse } = await getBusinessCategories({});
      return response?.data?.data?.categories || [];
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // replaces cacheTime in v5
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    categories: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
};
export const useGetStateLocation = () => {
  const [getState] = useGetState();

  const query = useQuery<any[], Error>({
    queryKey: ['business-states'],
    queryFn: async () => {
      const response: { data: any } = await getState({});
      return response?.data?.data?.states || [];
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    states: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
};

export const useGetSubCategories = (categoryId?: string | number) => {
  return useQuery({
    queryKey: ['sub-categories', categoryId], // 🔥 refetches automatically if categoryId changes
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/generic/listing-categories/${categoryId}/sub-categories`,
      );
      return (
        data?.data?.listing_sub_categories || [{ label: 'n/a', value: 'n/a' }]
      );
    },
    enabled: !!categoryId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetAbusinessInfo = (businessId?: string | number) => {
  return useQuery({
    queryKey: ['GetAbusinessInfo', businessId], // 🔥 refetches automatically if categoryId changes
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/businesses/${businessId}?include=listings,listingsCount,category,businessType,subCategories,locations,contacts`,
      );
      return data?.data?.business || { label: 'n/a', value: 'n/a' };
    },
    enabled: !!businessId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetAllBank = (search = '') => {
  return useQuery({
    queryKey: ['get-banks', search],
    queryFn: async () => {
      const { data } = await apiInstance.get('/user/banks?search=' + search);
      console.log('gello', data?.data);
      return data;
    },
    // enabled: !!categoryId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetSingInHistory = (page = 1) => {
  return useQuery<LoginHistoryResponse>({
    queryKey: ['signinhistory', page],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/login-histories?page=${page}`,
      );
      return (data as LoginHistoryResponse) || {};
    },
    staleTime: 20000,
    refetchOnWindowFocus: true,
  });
};

export const useGetSubCategories2 = (categoryId?: string | number) => {
  return useQuery<SubCategoryResponse>({
    queryKey: ['sub-categories2', categoryId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/quote-request/generic/categories/${categoryId}?include=subCategories`,
      );
      // ✅ Return the full structured response as expected by the interface
      return data as SubCategoryResponse;
    },
    enabled: !!categoryId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useSearchSubCat = (search?: string | number) => {
  return useQuery<SearchSubCategoryResponse>({
    queryKey: ['subsearch-categories2', search],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/quote-request/generic/sub-categories?filter[name]=${search}`,
      );
      // ✅ Return the full structured response as expected by the interface
      return (data as SearchSubCategoryResponse) || [];
    },
    enabled: !!search,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

// export const useGetResponses = () => {
export const useGetResponses = (page: number = 1) => {
  return useQuery({
    queryKey: ['quote-response-res', page],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/quote-request/user/quote-requests/responses?page=${page}`,
      );

      const allServiceProviders =
        data?.data?.quote_requests?.data?.flatMap(
          (quote: QuoteRequest) => quote.service_providers || [],
        ) || [];

      return {
        ...data,
        allServiceProviders,
      } as QuoteRequestsResponse2;
    },
    refetchOnWindowFocus: true,
  });
};

// export const useGetResponses = () => {
//   return useQuery({
//     queryKey: ['quote-response-res'],
//     queryFn: async () => {
//       // mock API request
//       await new Promise(r => setTimeout(r, 300)); // simulate latency
//       const data = {
//         success: true,
//         code: 0,
//         locale: 'en',
//         message: 'Quote requests fetched successfully.',
//         data: {
//           quote_requests: {
//             current_page: 1,
//             data: [
//               {
//                 id: 1,
//                 user_id: 35912,
//                 sub_category_id: 1,
//                 expertise: 'Agricultural farmer',
//                 budget: 50000,
//                 start_date: '2024-12-01T00:00:00.000000Z',
//                 end_date: '2024-12-31T00:00:00.000000Z',
//                 address: '14164 Keebler Forks',
//                 is_open: true,
//                 description:
//                   'Vel esse deleniti commodi ullam ut culpa inventore natus. Delectus laboriosam aut non fuga.',
//                 is_active: 1,
//                 activated_at: '2024-11-09 14:24:42',
//                 created_at: '2024-11-09T13:24:42.000000Z',
//                 updated_at: '2024-11-09T13:24:42.000000Z',
//                 deleted_at: null,
//                 service_providers: [
//                   {
//                     id: 1,
//                     quote_request_id: 1,
//                     business_id: 676194,
//                     is_accepted: false,
//                     response: null,
//                     created_at: '2024-11-16T14:08:09.000000Z',
//                     updated_at: '2024-11-16T14:08:09.000000Z',
//                     business: {
//                       id: 676194,
//                       name: 'Snazzy Biz',
//                       profile:
//                         'Use the redundant SDD circuit, then you can parse the primary driver!',
//                       logo: 'https://cn-library-staging.s3.eu-west-2.amazonaws.com/4313/yes.jpg',
//                       average_rating: '0.00',
//                     },
//                   },
//                   {
//                     id: 3,
//                     quote_request_id: 1,
//                     business_id: 1268730,
//                     is_accepted: false,
//                     response: null,
//                     created_at: '2024-11-29T21:37:52.000000Z',
//                     updated_at: '2024-11-29T21:37:52.000000Z',
//                     business: {
//                       id: 1268730,
//                       name: 'Zieme, Olson and Crona',
//                       profile:
//                         'Try to connect the EXE system, maybe it will parse the cross-platform capacitor!',
//                       logo: 'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
//                       average_rating: '0.00',
//                     },
//                   },
//                 ],
//               },
//             ],
//             first_page_url: null,
//             from: 1,
//             last_page: 1,
//             last_page_url: null,
//             links: [],
//             next_page_url: null,
//             path: null,
//             per_page: 15,
//             prev_page_url: null,
//             to: 1,
//             total: 1,
//           },
//         },
//       };

//       const allServiceProviders =
//         data.data.quote_requests.data.flatMap(
//           quote => quote.service_providers ?? [],
//         ) ?? [];

//       return { ...data, allServiceProviders } as QuoteRequestsResponse2;
//     },
//     refetchOnWindowFocus: true,
//   });
// };

//   return useQuery<QuoteRequestsResponse2>({
//     queryKey: ['quote-response-res'],
//     queryFn: async () => {
//       const { data } = await apiInstance.get(
//         `/quote-request/user/quote-requests/responses`,
//       );
//       // return data || {};
//       const allServiceProviders =
//         data?.data?.quote_requests?.data?.flatMap(
//           quote => quote.service_providers || [],
//         ) || [];
//       return {
//         success: true,
//         code: 0,
//         locale: 'en',
//         message: 'Quote requests fetched successfully.',
//         data: {
//           quote_requests: {
//             current_page: 1,
//             data: [
//               {
//                 id: 1,
//                 user_id: 35912,
//                 sub_category_id: 1,
//                 expertise: 'Agricultural farmer',
//                 budget: 50000,
//                 start_date: '2024-12-01T00:00:00.000000Z',
//                 end_date: '2024-12-31T00:00:00.000000Z',
//                 address: '14164 Keebler Forks',
//                 is_open: true,
//                 description:
//                   'Vel esse deleniti commodi ullam ut culpa inventore natus. Delectus laboriosam aut non fuga.',
//                 is_active: 1,
//                 activated_at: '2024-11-09 14:24:42',
//                 created_at: '2024-11-09T13:24:42.000000Z',
//                 updated_at: '2024-11-09T13:24:42.000000Z',
//                 deleted_at: null,
//                 service_providers: [
//                   {
//                     id: 1,
//                     quote_request_id: 1,
//                     business_id: 676194,
//                     is_accepted: false,
//                     response: null,
//                     created_at: '2024-11-16T14:08:09.000000Z',
//                     updated_at: '2024-11-16T14:08:09.000000Z',
//                     business: {
//                       id: 676194,
//                       id_number: 'CNB38bfca3a07',
//                       business_type_id: 1,
//                       owner_id: 35912,
//                       parent_id: null,
//                       category_id: 1,
//                       name: 'Snazzy Biz',
//                       slug: 'snazzy-biz-1268730',
//                       profile:
//                         'Use the redundant SDD circuit, then you can parse the primary driver!',
//                       verified_at: '2024-07-26T08:58:52.000000Z',
//                       sms_credit: null,
//                       creator_id: null,
//                       creator_type: null,
//                       has_changed_logo: true,
//                       health: 39,
//                       is_blocked: false,
//                       is_active: true,
//                       is_verified: true,
//                       is_confirmed: true,
//                       blocked_at: null,
//                       activated_at: '2024-07-26T08:58:52.000000Z',
//                       confirmed_at: '2024-07-26T08:58:52.000000Z',
//                       average_rating: '0.00',
//                       created_at: '2021-11-16T09:52:10.000000Z',
//                       updated_at: '2024-07-26T08:58:52.000000Z',
//                       deleted_at: null,
//                       is_featured: false,
//                       logo: 'https://cn-library-staging.s3.eu-west-2.amazonaws.com/4313/yes.jpg',
//                       reviews_count: 0,
//                     },
//                   },
//                   {
//                     id: 3,
//                     quote_request_id: 1,
//                     business_id: 1268730,
//                     is_accepted: false,
//                     response: null,
//                     created_at: '2024-11-29T21:37:52.000000Z',
//                     updated_at: '2024-11-29T21:37:52.000000Z',
//                     business: {
//                       id: 1268730,
//                       id_number: 'CNB3f6f5abad8',
//                       business_type_id: 1,
//                       owner_id: 35912,
//                       parent_id: null,
//                       category_id: 1,
//                       name: 'Zieme, Olson and Crona',
//                       slug: 'zieme-olson-and-crona-1268730',
//                       profile:
//                         'Try to connect the EXE system, maybe it will parse the cross-platform capacitor!',
//                       verified_at: null,
//                       sms_credit: null,
//                       creator_id: 35912,
//                       creator_type: 'App\\Models\\User',
//                       has_changed_logo: false,
//                       health: null,
//                       is_blocked: false,
//                       is_active: true,
//                       is_verified: true,
//                       is_confirmed: false,
//                       blocked_at: null,
//                       activated_at: null,
//                       confirmed_at: null,
//                       average_rating: '0.00',
//                       created_at: '2024-11-29T21:37:00.000000Z',
//                       updated_at: '2024-11-29T21:37:00.000000Z',
//                       deleted_at: null,
//                       is_featured: false,
//                       logo: 'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
//                       reviews_count: 0,
//                       category: {
//                         id: 1,
//                         name: 'Agriculture',
//                         slug: 'agriculture',
//                         description: '',
//                         is_active: true,
//                         created_at: '2020-04-29T17:39:19.000000Z',
//                         updated_at: null,
//                         deleted_at: null,
//                         featured_image:
//                           'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
//                         icon: 'http://api-connectnigeria.test/img/placeholders/icon.png',
//                       },
//                     },
//                   },
//                 ],
//               },
//             ],
//             first_page_url:
//               'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
//             from: 1,
//             last_page: 1,
//             last_page_url:
//               'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
//             links: [
//               {
//                 url: null,
//                 label: '&laquo; Previous',
//                 active: false,
//               },
//               {
//                 url: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
//                 label: '1',
//                 active: true,
//               },
//               {
//                 url: null,
//                 label: 'Next &raquo;',
//                 active: false,
//               },
//             ],
//             next_page_url: null,
//             path: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses',
//             per_page: 15,
//             prev_page_url: null,
//             to: 1,
//             total: 1,
//           },
//         },
//       };
//     },

//     // staleTime: 5 * 60 * 1000,
//     refetchOnWindowFocus: true,
//   });
// };
export const useGetUserBusiness = () => {
  return useQuery<BusinessResponse>({
    queryKey: ['user-business'],
    queryFn: async () => {
      const { data } = await apiInstance.get(`/user/businesses`);
      return data || {};
      //   success: true,
      //   code: 0,
      //   locale: 'en',
      //   message: 'Quote requests fetched successfully.',
      //   data: {
      //     quote_requests: {
      //       current_page: 1,
      //       data: [
      //         {
      //           id: 1,
      //           user_id: 35912,
      //           sub_category_id: 1,
      //           expertise: 'Agricultural farmer',
      //           budget: 50000,
      //           start_date: '2024-12-01T00:00:00.000000Z',
      //           end_date: '2024-12-31T00:00:00.000000Z',
      //           address: '14164 Keebler Forks',
      //           is_open: true,
      //           description:
      //             'Vel esse deleniti commodi ullam ut culpa inventore natus. Delectus laboriosam aut non fuga.',
      //           is_active: 1,
      //           activated_at: '2024-11-09 14:24:42',
      //           created_at: '2024-11-09T13:24:42.000000Z',
      //           updated_at: '2024-11-09T13:24:42.000000Z',
      //           deleted_at: null,
      //           service_providers: [
      //             {
      //               id: 1,
      //               quote_request_id: 1,
      //               business_id: 676194,
      //               is_accepted: false,
      //               response: null,
      //               created_at: '2024-11-16T14:08:09.000000Z',
      //               updated_at: '2024-11-16T14:08:09.000000Z',
      //               business: {
      //                 id: 676194,
      //                 id_number: 'CNB38bfca3a07',
      //                 business_type_id: 1,
      //                 owner_id: 35912,
      //                 parent_id: null,
      //                 category_id: 1,
      //                 name: 'Snazzy Biz',
      //                 slug: 'snazzy-biz-1268730',
      //                 profile:
      //                   'Use the redundant SDD circuit, then you can parse the primary driver!',
      //                 verified_at: '2024-07-26T08:58:52.000000Z',
      //                 sms_credit: null,
      //                 creator_id: null,
      //                 creator_type: null,
      //                 has_changed_logo: true,
      //                 health: 39,
      //                 is_blocked: false,
      //                 is_active: true,
      //                 is_verified: true,
      //                 is_confirmed: true,
      //                 blocked_at: null,
      //                 activated_at: '2024-07-26T08:58:52.000000Z',
      //                 confirmed_at: '2024-07-26T08:58:52.000000Z',
      //                 average_rating: '0.00',
      //                 created_at: '2021-11-16T09:52:10.000000Z',
      //                 updated_at: '2024-07-26T08:58:52.000000Z',
      //                 deleted_at: null,
      //                 is_featured: false,
      //                 logo: 'https://cn-library-staging.s3.eu-west-2.amazonaws.com/4313/yes.jpg',
      //                 reviews_count: 0,
      //               },
      //             },
      //             {
      //               id: 3,
      //               quote_request_id: 1,
      //               business_id: 1268730,
      //               is_accepted: false,
      //               response: null,
      //               created_at: '2024-11-29T21:37:52.000000Z',
      //               updated_at: '2024-11-29T21:37:52.000000Z',
      //               business: {
      //                 id: 1268730,
      //                 id_number: 'CNB3f6f5abad8',
      //                 business_type_id: 1,
      //                 owner_id: 35912,
      //                 parent_id: null,
      //                 category_id: 1,
      //                 name: 'Zieme, Olson and Crona',
      //                 slug: 'zieme-olson-and-crona-1268730',
      //                 profile:
      //                   'Try to connect the EXE system, maybe it will parse the cross-platform capacitor!',
      //                 verified_at: null,
      //                 sms_credit: null,
      //                 creator_id: 35912,
      //                 creator_type: 'App\\Models\\User',
      //                 has_changed_logo: false,
      //                 health: null,
      //                 is_blocked: false,
      //                 is_active: true,
      //                 is_verified: true,
      //                 is_confirmed: false,
      //                 blocked_at: null,
      //                 activated_at: null,
      //                 confirmed_at: null,
      //                 average_rating: '0.00',
      //                 created_at: '2024-11-29T21:37:00.000000Z',
      //                 updated_at: '2024-11-29T21:37:00.000000Z',
      //                 deleted_at: null,
      //                 is_featured: false,
      //                 logo: 'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
      //                 reviews_count: 0,
      //                 category: {
      //                   id: 1,
      //                   name: 'Agriculture',
      //                   slug: 'agriculture',
      //                   description: '',
      //                   is_active: true,
      //                   created_at: '2020-04-29T17:39:19.000000Z',
      //                   updated_at: null,
      //                   deleted_at: null,
      //                   featured_image:
      //                     'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
      //                   icon: 'http://api-connectnigeria.test/img/placeholders/icon.png',
      //                 },
      //               },
      //             },
      //           ],
      //         },
      //       ],
      //       first_page_url:
      //         'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //       from: 1,
      //       last_page: 1,
      //       last_page_url:
      //         'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //       links: [
      //         {
      //           url: null,
      //           label: '&laquo; Previous',
      //           active: false,
      //         },
      //         {
      //           url: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //           label: '1',
      //           active: true,
      //         },
      //         {
      //           url: null,
      //           label: 'Next &raquo;',
      //           active: false,
      //         },
      //       ],
      //       next_page_url: null,
      //       path: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses',
      //       per_page: 15,
      //       prev_page_url: null,
      //       to: 1,
      //       total: 1,
      //     },
      //   },
      // };
    },

    // staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetUserBusiness2 = () => {
  return useInfiniteQuery<BusinessResponse>({
    queryKey: ['user-business2'],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/businesses?include=locations,category`,
      );
      console.log(data, 'hello');
      return data || {};
      //   success: true,
      //   code: 0,
      //   locale: 'en',
      //   message: 'Quote requests fetched successfully.',
      //   data: {
      //     quote_requests: {
      //       current_page: 1,
      //       data: [
      //         {
      //           id: 1,
      //           user_id: 35912,
      //           sub_category_id: 1,
      //           expertise: 'Agricultural farmer',
      //           budget: 50000,
      //           start_date: '2024-12-01T00:00:00.000000Z',
      //           end_date: '2024-12-31T00:00:00.000000Z',
      //           address: '14164 Keebler Forks',
      //           is_open: true,
      //           description:
      //             'Vel esse deleniti commodi ullam ut culpa inventore natus. Delectus laboriosam aut non fuga.',
      //           is_active: 1,
      //           activated_at: '2024-11-09 14:24:42',
      //           created_at: '2024-11-09T13:24:42.000000Z',
      //           updated_at: '2024-11-09T13:24:42.000000Z',
      //           deleted_at: null,
      //           service_providers: [
      //             {
      //               id: 1,
      //               quote_request_id: 1,
      //               business_id: 676194,
      //               is_accepted: false,
      //               response: null,
      //               created_at: '2024-11-16T14:08:09.000000Z',
      //               updated_at: '2024-11-16T14:08:09.000000Z',
      //               business: {
      //                 id: 676194,
      //                 id_number: 'CNB38bfca3a07',
      //                 business_type_id: 1,
      //                 owner_id: 35912,
      //                 parent_id: null,
      //                 category_id: 1,
      //                 name: 'Snazzy Biz',
      //                 slug: 'snazzy-biz-1268730',
      //                 profile:
      //                   'Use the redundant SDD circuit, then you can parse the primary driver!',
      //                 verified_at: '2024-07-26T08:58:52.000000Z',
      //                 sms_credit: null,
      //                 creator_id: null,
      //                 creator_type: null,
      //                 has_changed_logo: true,
      //                 health: 39,
      //                 is_blocked: false,
      //                 is_active: true,
      //                 is_verified: true,
      //                 is_confirmed: true,
      //                 blocked_at: null,
      //                 activated_at: '2024-07-26T08:58:52.000000Z',
      //                 confirmed_at: '2024-07-26T08:58:52.000000Z',
      //                 average_rating: '0.00',
      //                 created_at: '2021-11-16T09:52:10.000000Z',
      //                 updated_at: '2024-07-26T08:58:52.000000Z',
      //                 deleted_at: null,
      //                 is_featured: false,
      //                 logo: 'https://cn-library-staging.s3.eu-west-2.amazonaws.com/4313/yes.jpg',
      //                 reviews_count: 0,
      //               },
      //             },
      //             {
      //               id: 3,
      //               quote_request_id: 1,
      //               business_id: 1268730,
      //               is_accepted: false,
      //               response: null,
      //               created_at: '2024-11-29T21:37:52.000000Z',
      //               updated_at: '2024-11-29T21:37:52.000000Z',
      //               business: {
      //                 id: 1268730,
      //                 id_number: 'CNB3f6f5abad8',
      //                 business_type_id: 1,
      //                 owner_id: 35912,
      //                 parent_id: null,
      //                 category_id: 1,
      //                 name: 'Zieme, Olson and Crona',
      //                 slug: 'zieme-olson-and-crona-1268730',
      //                 profile:
      //                   'Try to connect the EXE system, maybe it will parse the cross-platform capacitor!',
      //                 verified_at: null,
      //                 sms_credit: null,
      //                 creator_id: 35912,
      //                 creator_type: 'App\\Models\\User',
      //                 has_changed_logo: false,
      //                 health: null,
      //                 is_blocked: false,
      //                 is_active: true,
      //                 is_verified: true,
      //                 is_confirmed: false,
      //                 blocked_at: null,
      //                 activated_at: null,
      //                 confirmed_at: null,
      //                 average_rating: '0.00',
      //                 created_at: '2024-11-29T21:37:00.000000Z',
      //                 updated_at: '2024-11-29T21:37:00.000000Z',
      //                 deleted_at: null,
      //                 is_featured: false,
      //                 logo: 'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
      //                 reviews_count: 0,
      //                 category: {
      //                   id: 1,
      //                   name: 'Agriculture',
      //                   slug: 'agriculture',
      //                   description: '',
      //                   is_active: true,
      //                   created_at: '2020-04-29T17:39:19.000000Z',
      //                   updated_at: null,
      //                   deleted_at: null,
      //                   featured_image:
      //                     'http://api-connectnigeria.test/img/placeholders/featured-image.jpg',
      //                   icon: 'http://api-connectnigeria.test/img/placeholders/icon.png',
      //                 },
      //               },
      //             },
      //           ],
      //         },
      //       ],
      //       first_page_url:
      //         'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //       from: 1,
      //       last_page: 1,
      //       last_page_url:
      //         'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //       links: [
      //         {
      //           url: null,
      //           label: '&laquo; Previous',
      //           active: false,
      //         },
      //         {
      //           url: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses?page=1',
      //           label: '1',
      //           active: true,
      //         },
      //         {
      //           url: null,
      //           label: 'Next &raquo;',
      //           active: false,
      //         },
      //       ],
      //       next_page_url: null,
      //       path: 'http://api-connectnigeria.test/api/v1/quote-request/user/quote-requests/responses',
      //       per_page: 15,
      //       prev_page_url: null,
      //       to: 1,
      //       total: 1,
      //     },
      //   },
      // };
    },
    getNextPageParam: lastPage => {
      const nextUrl = lastPage?.data?.businesses.next_page_url;
      if (!nextUrl) return undefined;

      const nextPage = new URL(nextUrl).searchParams?.get('page');
      return Number(nextPage);
    },
    initialPageParam: 1,
    // staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetRequestQuotes = () => {
  return useQuery<QuoteRequestsResponse>({
    queryKey: ['quote-response-quotes'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/quote-request/user/quote-requests`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      return data || [{}];
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetQuotesBank = () => {
  return useQuery<any>({
    queryKey: ['get-account-user'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/user/bank-accounts`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      return data || [{}];
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetReferalStats = () => {
  return useQuery<ReferralStatsResponse>({
    queryKey: ['get-referal-stats'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/user/referrals/stats`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      return data || [{}];
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetmYReferal = () => {
  return useQuery<any>({
    queryKey: ['get-MY-referal'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/user/referrals/my-referrals`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      return data;
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetmYCommisions = () => {
  return useQuery<ReferralCommissionsResponse>({
    queryKey: ['get-MY-commissions'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/user/referrals/my-commissions?include=referred`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      return data;
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetmYTransfer = () => {
  return useQuery<{ data: { data: TransferType[] } }>({
    queryKey: ['get-MY-transfer'],
    queryFn: async () => {
      // const { data } = await apiInstance.get(
      //   `/quote-request/user/quote-requests`,
      // );
      const { data } = await apiInstance.get(
        `/user/transfers/history`,
        // `/quote-request/user/quote-requests?is_my_quotes=1`,
      );
      // console.log(data, 'transfer');
      return data;
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetProfile = () => {
  const dispatch = useDispatch();
  return useQuery<QuoteRequestsResponse>({
    queryKey: ['/user-profile'],
    queryFn: async () => {
      const { data } = await apiInstance.get(`/user/profile?include=referrals`);
      dispatch(updateUser(data?.data?.user));
      // console.log(data?.data?.user,'xx')
      return data || [{}];
    },
    staleTime: 50 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useUserGetSubType = () => {
  return useQuery<ActiveSubscriptionResponse>({
    queryKey: ['sub-types'],
    queryFn: async () => {
      let { data } = await apiInstance.get(
        '/quote-request/user/quote-requests/subscription?include=quoteRequestSubscriptionPlan',
        // '/quote-request/user/quote-requests/responses',
      );
      return data || {};
    },

    // staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetUserQuotes = (page: number) => {
  return useQuery<QuoteRequestsResponse>({
    queryKey: ['get-quotes', page], // 🔥 refetches automatically if categoryId changes
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/quote-request/user/quote-requests?is_my_quotes=1&page=${page}`,
      );
      return data || [{}];
    },
    enabled: true,
    // // staleTime: 5 * 60 * 1000,
    // refetchOnWindowFocus: false,
  });
};

// export const useGetUserQuotes = (page: number) => {
//   return useQuery<QuoteRequestsResponse>({
//     queryKey: ['get-quotes', page], // refetch when page changes
//     queryFn: async () => {
//       const { data } = await apiInstance.get(
//         `/quote-request/user/quote-requests?is_my_quotes=1&page=${page}`,
//       );
//       return data;
//     },
//     keepPreviousData: true,
//   });
// };
export const useGetCities = (stateId?: string | number) => {
  return useQuery({
    queryKey: ['cities', stateId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/generic/cities?filter[state_id]=${stateId}`,
      );
      return data?.data?.cities || [{ label: 'n/a', value: 'n/a' }];
    },
    enabled: !!stateId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const getBusinessCities = async (stateId?: string | number) => {
  if (!stateId) return [];

  try {
    const { data } = await apiInstance.get(
      `/generic/cities?filter[state_id]=${stateId}`,
    );

    return data?.data?.cities || [{ label: 'n/a', value: 'n/a' }];
  } catch (error) {
    console.error('Error fetching business cities:', error);
    return [{ label: 'n/a', value: 'n/a' }];
  }
};
export const useGetLga = (cityId?: string | number) => {
  return useQuery({
    queryKey: ['getlga', cityId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/generic/local-governments?filter[city_id]=${cityId}`,
      );
      return data?.data?.local_governments || [{ label: 'n/a', value: 'n/a' }];
    },
    enabled: !!cityId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const getLga = async (cityId?: string | number) => {
  if (!cityId) return [];

  try {
    const { data } = await apiInstance.get(
      `/generic/local-governments?filter[city_id]=${cityId}`,
    );

    return data?.data?.local_governments || [{ label: 'n/a', value: 'n/a' }];
  } catch (error) {
    console.error('Error fetching LGAs:', error);
    return [{ label: 'n/a', value: 'n/a' }];
  }
};

export const useGetBusinessHours = (bussId?: string | number) => {
  return useQuery({
    queryKey: ['getbusiness_hour', bussId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/businesses/${bussId}/hours`,
      );
      return data?.data?.hours || [{}];
    },
    enabled: !!bussId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
export const useGetBusinessGallery = (bussId?: string | number) => {
  return useQuery({
    queryKey: ['getbusiness_gallery', bussId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/businesses/${bussId}/galleries`,
      );
      return data?.data || [{}];
    },
    enabled: !!bussId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetBusinessLocation = (bussId?: string | number) => {
  return useQuery({
    queryKey: ['getbusiness_hours_all', bussId],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/user/businesses/${bussId}/locations`,
      );
      return (data?.data?.locations as Address[]) || [{}];
    },
    enabled: !!bussId,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

export const useGetPrivacy = () => {
  return useQuery({
    queryKey: ['getPrivacyPlocy'],
    queryFn: async () => {
      const { data } = await apiInstance.get(`/user/privacy-settings`);
      return (data as PrivacySettingsResponse) || {};
    },
    staleTime: 10000,
    refetchOnWindowFocus: true,
  });
};

export interface TaskSummary {
  total: number;
  completed: string;
  in_progress: string;
  pending: string;
}

export const useGetStats = () => {
  return useQuery<TaskSummary>({
    queryKey: ['getStat'],
    queryFn: async () => {
      const { data } = await apiInstance.get(
        `/quote-request/user/quote-requests/statistics`,
      );
      return (
        data?.data?.statistics || [
          { total: 0, completed: '0', in_progress: '0', pending: '0' },
        ]
      );
    },
    // staleTime: 5 * 60 * 1000,
    // refetchOnWindowFocus: false,
  });
};

export const useGetNotifySettings = () => {
  return useQuery<any>({
    queryKey: ['getNotifySettingss'],
    queryFn: async () => {
      const { data } = await apiInstance.get(`/user/notification-settings`);
      return data?.data || {};
    },
    // staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};

// export const useGetAllNotify = () => {
//   return useQuery<NotificationResponse2>({
//     queryKey: ['getNotifiess'],
//     queryFn: async () => {
//       const response = await apiInstance.get<NotificationResponse2>(
//         '/user/notifications',
//       );
//       // return response.data;
//       return {
//         success: true,
//         code: 0,
//         locale: 'en',
//         message: 'Notifications fetched successfully',
//         data: {
//           current_page: 1,
//           data: [
//             {
//               id: 'abb4a69f-539d-490e-b79e-fbc9d6a0c642',
//               type: 'App\\Notifications\\InAppNotification',
//               notifiable_type: 'App\\Models\\User',
//               notifiable_id: 42631,
//               data: {
//                 type: 'QuoteRequest',
//                 data: {
//                   action_type: 'qr_new_quote',
//                   quote_id: 2,
//                   title: 'A potential client is waiting',
//                   message:
//                     'New Agricultural farmer 1 job posted near you. Send your quote now to get hired',
//                 },
//               },
//               read_at: null,
//               created_at: '2025-10-24T15:33:11.000000Z',
//               updated_at: '2025-10-24T15:33:11.000000Z',
//             },
//           ],
//           first_page_url:
//             'http://localhost:8000/api/v1/user/notifications?page=1',
//           from: 1,
//           last_page: 1,
//           last_page_url:
//             'http://localhost:8000/api/v1/user/notifications?page=1',
//           links: [
//             {
//               url: null,
//               label: '&laquo; Previous',
//               active: false,
//             },
//             {
//               url: 'http://localhost:8000/api/v1/user/notifications?page=1',
//               label: '1',
//               active: true,
//             },
//             {
//               url: null,
//               label: 'Next &raquo;',
//               active: false,
//             },
//           ],
//           next_page_url: null,
//           path: 'http://localhost:8000/api/v1/user/notifications',
//           per_page: 15,
//           prev_page_url: null,
//           to: 1,
//           total: 1,
//         },
//       };
//     },
//     refetchOnWindowFocus: true,
//     // staleTime: 5 * 60 * 1000,
//   });
// };

export const useGetAllNotify = () => {
  return useInfiniteQuery({
    queryKey: ['notifications'],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await apiInstance.get(
        `/user/notifications?page=${pageParam}`,
      );
      return response.data;
      // return {
      //   success: true,
      //   code: 0,
      //   locale: 'en',
      //   message: 'Notifications fetched successfully',
      //   data: {
      //     current_page: 1,
      //     data: [
      //       {
      //         id: 'abb4a69f-539d-490e-b79e-fbc9d6a0c642',
      //         type: 'App\\Notifications\\InAppNotification',
      //         notifiable_type: 'App\\Models\\User',
      //         notifiable_id: 42631,
      //         data: {
      //           type: 'QuoteRequest',
      //           data: {
      //             action_type: 'qr_new_quote',
      //             quote_id: 2,
      //             title: 'A potential client is waiting',
      //             message:
      //               'New Agricultural farmer 1 job posted near you. Send your quote now to get hired',
      //           },
      //         },
      //         read_at: null,
      //         created_at: '2025-10-24T15:33:11.000000Z',
      //         updated_at: '2025-10-24T15:33:11.000000Z',
      //       },
      //     ],
      //     first_page_url:
      //       'http://localhost:8000/api/v1/user/notifications?page=1',
      //     from: 1,
      //     last_page: 1,
      //     last_page_url:
      //       'http://localhost:8000/api/v1/user/notifications?page=1',
      //     links: [
      //       {
      //         url: null,
      //         label: '&laquo; Previous',
      //         active: false,
      //       },
      //       {
      //         url: 'http://localhost:8000/api/v1/user/notifications?page=1',
      //         label: '1',
      //         active: true,
      //       },
      //       {
      //         url: null,
      //         label: 'Next &raquo;',
      //         active: false,
      //       },
      //     ],
      //     next_page_url: null,
      //     path: 'http://localhost:8000/api/v1/user/notifications',
      //     per_page: 15,
      //     prev_page_url: null,
      //     to: 1,
      //     total: 1,
      //   },
      // };
    },
    getNextPageParam: lastPage => {
      const nextUrl = lastPage?.data?.next_page_url;
      if (!nextUrl) return undefined;

      const nextPage = new URL(nextUrl).searchParams.get('page');
      return Number(nextPage);
    },
    initialPageParam: 1,
  });
};

export const useBusinessContact = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/contact`,
      data: request,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useReadNotification = () => {
  const queryClient = useQueryClient();

  const readNotification = async (notifyId: string | number): Promise<any> => {
    const { data } = await apiInstance.request({
      method: 'post',
      url: `/user/notifications/read/${notifyId}`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 60_000,
    });

    // Invalidate cached notifications
    queryClient.invalidateQueries({ queryKey: ['notifications'] });

    return data;
  };
  return readNotification;
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();

  const readNotification = async (notifyId: string | number): Promise<any> => {
    const { data } = await apiInstance.request({
      method: 'delete',
      url: `user/notifications/${notifyId}`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 60_000,
    });

    // Invalidate cached notifications
    queryClient.invalidateQueries({ queryKey: ['notifications'] });

    return data;
  };

  return readNotification;
};
export const useDeleteBusiness = () => {
  const queryClient = useQueryClient();

  const deleteBusiness = async (bueinssId: string | number): Promise<any> => {
    const { data } = await apiInstance.request({
      method: 'delete',
      url: `/user/businesses/${bueinssId}`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 60_000,
    });

    // Invalidate
    queryClient.invalidateQueries({ queryKey: ['user-business'] });
    queryClient.invalidateQueries({ queryKey: ['user-business2'] });

    return data;
  };

  return deleteBusiness;
};

export const usePostNotifySettings = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/notification-settings`,
      data: request,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useToggleEmail = (busId?: string | number) => [
  async (): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/privacies/toggle-show-email`,
      data: null,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useTogglePhone = (busId?: string | number) => [
  async (): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/privacy-settings/toggle-show-phone`,
      data: null,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useToggleCookies = (busId?: string | number) => [
  async (): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/privacy-settings/toggle-collect-cookies`,
      data: null,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useToggleAdds = (busId?: string | number) => [
  async (): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/privacy-settings/toggle-personalized-ads`,
      data: null,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useSignoutHistory = (loginHistoryId?: string | number) => [
  async (request: any): Promise<any> => {
    console.log(loginHistoryId);
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/login-histories/${request}/sign-out`,
      data: null,
      headers: {
        'Content-Type': 'application/json', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useAcceptResponse = ({
  quoteRequestId,
  quoteRequestServiceProviderId,
}: {
  quoteRequestId?: string | number;
  quoteRequestServiceProviderId?: string | number;
}) => [
  async (): Promise<any> => {
    // const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/quote-request/user/quote-requests/${quoteRequestId}/service-providers/${quoteRequestServiceProviderId}/update-offer`,
      data: '',
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 60_000,
    });

    return data;
  },
];

export const useBusinessGallery = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/galleries`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useBusinessGallery2 = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${busId}/galleries`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useBusinessKycUpload = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/kyc`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useupdateBank = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/bank-accounts`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const usePrivacyPost = (busId?: string | number) => [
  async (request: URLSearchParams): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'put',
      url: `/user/privacy-settings`,
      data: request,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      transformRequest: [data => data.toString()],
      timeout: 60_000,
    });
    return data;
  },
];

export const useDeactivateAccount = (busId?: string | number) => [
  async (request: URLSearchParams): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'patch',
      url: `/user/deactivate-account`,
      data: request,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      transformRequest: [data => data.toString()],
      timeout: 60_000,
    });
    return data;
  },
];

export const useBusinessHours = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${busId ? busId : businessId}/hours`,
      data: request,
      headers: {
        // 'Content-Type': 'multipart/form-data',
        'Content-Type': 'application/json',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useRespondToQuotes = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/quote-request/user/quote-request-service-providers`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useBusinessLocation = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/businesses/${businessId}/locations`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useBusinessModify = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    // const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/quote-request/user/qr-enable/request`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];
export const useProfilePost = (busId?: string | number) => [
  async (request: any): Promise<any> => {
    // const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',
      url: `/user/profile`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useupdateBusinessAddress = (busId?: string | number) => [
  async (buss_id: any, id: any, request: any): Promise<any> => {
    // const businessId = (await TokenStorage?.get('provider_bus_id')) || '';
    const data: any = await apiInstance.request({
      method: 'post',

      url: `/user/businesses/${buss_id}/locations/${id}`,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useGetBusinessTypes = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'get',
      url: serviceLiks.getBusTypes, // make sure this matches your API constant
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useChangePassword = () => [
  async (request: any): Promise<any> => {
    const data: any = await apiInstance.request({
      method: 'post',
      url: serviceLiks.changePassword,
      data: request,
      headers: {
        'Content-Type': 'multipart/form-data', // important
      },
      timeout: 60_000,
    });
    return data;
  },
];

export const useDeleteQuoteRequest = (onDelete: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (quoteRequestId: number | string) => {
      const { data } = await apiInstance.delete(
        `/quote-request/user/quote-requests/${quoteRequestId}`,
      );
      return data;
    },
    onSuccess: (_, quoteRequestId) => {
      queryClient.invalidateQueries({ queryKey: ['get-quotes'] });
      queryClient.invalidateQueries({ queryKey: ['getStat'] });
      // onDelete?.();
      showToast({
        message: 'Quote request deleted successfully.',
        type: 'success',
      });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        'Failed to delete quote request. Please try again.';
      Alert.alert('Error', message);
    },
  });
};
