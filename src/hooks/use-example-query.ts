import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/lib/axios/instance';

interface ExampleData {
  id: number;
  title: string;
}

async function fetchExampleData(): Promise<ExampleData> {
  // Replace with your actual API endpoint
  const response = await axiosInstance.get<ExampleData>('/data');
  return response.data;
}

export function useExampleQuery() {
  return useQuery({
    queryKey: ['example'],
    queryFn: fetchExampleData,
  });
}

