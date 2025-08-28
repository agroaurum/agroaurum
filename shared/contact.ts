export interface ContactSubmission {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  inquiryType: string;
  products?: string;
  quantity?: string;
  message: string;
  status: 'new' | 'contacted' | 'in-progress' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high';
  assignedTo?: {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
  };
  notes?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  inquiryType: string;
  products?: string;
  quantity?: string;
  message: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  data?: ContactSubmission;
}

export interface ContactListResponse {
  success: boolean;
  data: ContactSubmission[];
  total: number;
  page: number;
  limit: number;
}

export interface ContactFilters {
  status?: string;
  inquiryType?: string;
  products?: string;
  priority?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}
