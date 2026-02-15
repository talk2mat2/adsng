import { useQuery } from '@tanstack/react-query';
import { useGetBusinessTypes } from '../services'; // you'll create this service

// --- Interfaces ---

export interface BusinessType {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface ApiResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    business_types: {
      current_page: number;
      data: BusinessType[];
      total: number;
      per_page: number;
    };
  };
}

// --- Hook ---

export const useBusinessTypes = () => {
  const [getBusinessTypes] = useGetBusinessTypes();

  const query = useQuery<BusinessType[], Error>({
    queryKey: ['business-types'],
    queryFn: async () => {
      const response: { data: any } = await getBusinessTypes({});
      return response?.data?.data?.business_types || [];
    },
    staleTime: 10 * 60 * 1000, // 10 mins
    gcTime: 30 * 60 * 1000, // replaces cacheTime
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    businessTypes: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
};
