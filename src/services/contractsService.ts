import axios from 'axios';
import { toast } from 'sonner';
import type { Contract, ContractFilters, ContractFormData } from '../types/contract';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});

export class ContractsService {
  static async getContracts(filters: ContractFilters): Promise<{
    data: Contract[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    try {
      const searchParams = new URLSearchParams();
      
      searchParams.append('page', (filters.page || 1).toString());
      searchParams.append('limit', (filters.limit || 10).toString());

      if (filters.search) {
        searchParams.append('search', filters.search);
      }

      if (filters.supplier) {
        searchParams.append('supplier', filters.supplier);
      }

      if (filters.status) {
        searchParams.append('status', filters.status);
      }

      if (filters.category) {
        searchParams.append('category', filters.category);
      }

      if (filters.startDate) {
        const startDate = filters.startDate.toISOString().split('T')[0];
        searchParams.append('startDate', startDate);
      }

      if (filters.endDate) {
        const endDate = filters.endDate.toISOString().split('T')[0];
        searchParams.append('endDate', endDate);
      }

      const response = await api.get(`/contracts?${searchParams.toString()}`);

      const page = filters.page || 1;
      const limit = filters.limit || 10;
      
      // A API retorna { contracts: [...], total: number }
      const contracts = response.data.contracts || [];
      const total = response.data.total || contracts.length;
      const totalPages = Math.ceil(total / limit);

      return {
        data: contracts,
        total,
        page,
        limit,
        totalPages,
      };
    } catch (error) {
      console.error('Erro ao buscar contratos:', error);
      toast.error('Erro ao carregar contratos. Tente novamente.');
      throw new Error('Falha ao carregar contratos');
    }
  }

  static async createContract(data: ContractFormData): Promise<Contract> {
    try {
      const payload = {
        supplier: data.supplier,
        status: data.status,
        amount: data.amount,
        category: data.category,
        startDate: data.startDate.toISOString().split('T')[0],
        endDate: data.endDate.toISOString().split('T')[0],
        description: data.description,
        responsible: data.responsible,
      };

      const response = await api.post<Contract>('/contracts', payload);
      toast.success('Contrato criado com sucesso!');
      return response.data;
    } catch (error) {
      console.error('Erro ao criar contrato:', error);
      toast.error('Erro ao criar contrato. Verifique os dados e tente novamente.');
      throw new Error('Falha ao criar contrato');
    }
  }

  static async updateContract(id: number, data: Partial<ContractFormData>): Promise<Contract> {
    try {
      const payload: Record<string, string | number> = {};

      if (data.supplier) payload.supplier = data.supplier;
      if (data.status) payload.status = data.status;
      if (data.amount !== undefined) payload.amount = data.amount;
      if (data.category) payload.category = data.category;
      if (data.startDate) payload.startDate = data.startDate.toISOString().split('T')[0];
      if (data.endDate) payload.endDate = data.endDate.toISOString().split('T')[0];
      if (data.description) payload.description = data.description;
      if (data.responsible) payload.responsible = data.responsible;

      const response = await api.put<Contract>(`/contracts/${id}`, payload);
      toast.success('Contrato atualizado com sucesso!');
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar contrato:', error);
      toast.error('Erro ao atualizar contrato. Verifique os dados e tente novamente.');
      throw new Error('Falha ao atualizar contrato');
    }
  }

  static async deleteContract(id: number): Promise<void> {
    try {
      await api.delete(`/contracts/${id}`);
      toast.success('Contrato excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir contrato:', error);
      toast.error('Erro ao excluir contrato. Tente novamente.');
      throw new Error('Falha ao excluir contrato');
    }
  }

  static async getContract(id: number): Promise<Contract> {
    try {
      const response = await api.get<Contract>(`/contracts/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar contrato:', error);
      toast.error('Erro ao carregar detalhes do contrato.');
      throw new Error('Falha ao carregar contrato');
    }
  }
}
