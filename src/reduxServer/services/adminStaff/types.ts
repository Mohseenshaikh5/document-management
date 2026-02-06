export interface AdminStaff {
  data: any;
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  is_active:boolean;
  mobile: string;
  dob: string;
  ID_num: string;
  gender: string;
  ID_type: string;



}


export interface AdminStaffApiResponse {
  total: number;
  page: string | null;
  data: AdminStaff[];
}


export interface AdminStaffPayload {
 first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  dob: string;
  ID_num: string;
  gender: string;
  ID_type: string;
}



export interface UpdateAdminStaffPayload extends Partial<AdminStaffPayload> {
  id: number;
}


