import { useState, useCallback } from 'react';
import type { Contract, ContractFilters, ContractFormData } from '../types/contract';
import { ContractsService } from '../services/contractsService';

export function useContracts() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchContracts = useCallback(async (filters: ContractFilters) => {
    setLoading(true);
    try {
      const result = await ContractsService.getContracts(filters);
      setContracts(result.data);
      return result;
    } catch {
      // Toast de erro já exibido no serviço
      return {
        data: [],
        total: 0,
        page: filters.page || 1,
        limit: filters.limit || 10,
        totalPages: 0,
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createContract = async (data: ContractFormData): Promise<Contract> => {
    setLoading(true);
    try {
      const newContract = await ContractsService.createContract(data);
      setContracts(prev => [newContract, ...prev]);
      return newContract;
    } finally {
      setLoading(false);
    }
  };

  const updateContract = async (id: number, data: Partial<ContractFormData>): Promise<Contract> => {
    setLoading(true);
    try {
      const updatedContract = await ContractsService.updateContract(id, data);
      setContracts(prev => prev.map(c => c.id === id ? updatedContract : c));
      return updatedContract;
    } finally {
      setLoading(false);
    }
  };

  const deleteContract = async (id: number): Promise<void> => {
    setLoading(true);
    try {
      await ContractsService.deleteContract(id);
      setContracts(prev => prev.filter(c => c.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const getContract = async (id: number): Promise<Contract | null> => {
    try {
      return await ContractsService.getContract(id);
    } catch {
      // Toast de erro já exibido no serviço
      return null;
    }
  };

  return {
    contracts,
    loading,
    fetchContracts,
    createContract,
    updateContract,
    deleteContract,
    getContract,
  };
}
