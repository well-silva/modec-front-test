export interface Contract {
  id: number;
  supplier: string;
  status: ContractStatus;
  amount: number;
  category: string;
  startDate: string; // API retorna string ISO
  endDate: string; // API retorna string ISO
  description: string;
  responsible: string;
}

export type ContractStatus = 'pending' | 'active' | 'expired' | 'cancelled' | 'completed';

export interface ContractFilters {
  page?: number;
  limit?: number;
  search?: string;
  supplier?: string;
  status?: string;
  category?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface ContractFormData {
  supplier: string;
  status: ContractStatus;
  amount: number;
  category: string;
  startDate: Date;
  endDate: Date;
  description: string;
  responsible: string;
}

export interface ApiResponse {
  contracts: Contract[];
  total: number;
}
