export interface Client {
  data: any;
  cases: any;
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  is_active: boolean;
}

export interface ClientApiResponse {
  results: any;
  data: Client[];
  count: number;
}
