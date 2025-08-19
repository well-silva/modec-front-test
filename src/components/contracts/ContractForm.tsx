import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import type { Contract, ContractFormData, ContractStatus } from '../../types/contract';

interface ContractFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ContractFormData) => Promise<void>;
  contract?: Contract;
  loading?: boolean;
}

interface FormErrors {
  supplier?: string;
  amount?: string;
  status?: string;
  category?: string;
  responsible?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export function ContractForm({ open, onOpenChange, onSubmit, contract, loading = false }: ContractFormProps) {
  const [formData, setFormData] = useState<ContractFormData>({
    supplier: '',
    amount: 0,
    status: 'pending',
    category: '',
    responsible: '',
    startDate: new Date(),
    endDate: new Date(),
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (contract) {
      setFormData({
        supplier: contract.supplier,
        amount: contract.amount,
        status: contract.status,
        category: contract.category,
        responsible: contract.responsible,
        startDate: new Date(contract.startDate),
        endDate: new Date(contract.endDate),
        description: contract.description,
      });
    } else {
      setFormData({
        supplier: '',
        amount: 0,
        status: 'pending',
        category: '',
        responsible: '',
        startDate: new Date(),
        endDate: new Date(),
        description: '',
      });
    }
    setErrors({});
  }, [contract, open]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.supplier.trim()) {
      newErrors.supplier = 'Fornecedor é obrigatório';
    }

    if (formData.amount <= 0) {
      newErrors.amount = 'Valor deve ser maior que zero';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Categoria é obrigatória';
    }

    if (!formData.responsible.trim()) {
      newErrors.responsible = 'Responsável é obrigatório';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Descrição é obrigatória';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Descrição deve ter pelo menos 10 caracteres';
    }

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      newErrors.endDate = 'Data de fim deve ser posterior à data de início';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
      onOpenChange(false);
    } catch (error) {
      console.error('Erro ao salvar contrato:', error);
    }
  };

  const handleInputChange = (field: keyof ContractFormData, value: string | number | Date | ContractStatus) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Limpar erro do campo quando usuário começar a digitar
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {contract ? 'Editar Contrato' : 'Novo Contrato'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Fornecedor */}
            <div className="space-y-2">
              <label htmlFor="supplier" className="text-sm font-medium">
                Fornecedor *
              </label>
              <Input
                id="supplier"
                value={formData.supplier}
                onChange={(e) => handleInputChange('supplier', e.target.value)}
                placeholder="Nome do fornecedor"
                disabled={loading}
                className={errors.supplier ? 'border-red-500' : ''}
              />
              {errors.supplier && (
                <p className="text-sm text-red-500">{errors.supplier}</p>
              )}
            </div>

            {/* Valor */}
            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Valor *
              </label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                disabled={loading}
                className={errors.amount ? 'border-red-500' : ''}
              />
              {errors.amount && (
                <p className="text-sm text-red-500">{errors.amount}</p>
              )}
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label htmlFor="status" className="text-sm font-medium">
                Status *
              </label>
              <Select
                value={formData.status}
                onValueChange={(value: ContractStatus) => handleInputChange('status', value)}
                disabled={loading}
              >
                <SelectTrigger className={errors.status ? 'border-red-500' : ''}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="expired">Expirado</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                  <SelectItem value="completed">Concluído</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && (
                <p className="text-sm text-red-500">{errors.status}</p>
              )}
            </div>

            {/* Categoria */}
            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-medium">
                Categoria *
              </label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                placeholder="Categoria do contrato"
                disabled={loading}
                className={errors.category ? 'border-red-500' : ''}
              />
              {errors.category && (
                <p className="text-sm text-red-500">{errors.category}</p>
              )}
            </div>

            {/* Responsável */}
            <div className="space-y-2">
              <label htmlFor="responsible" className="text-sm font-medium">
                Responsável *
              </label>
              <Input
                id="responsible"
                value={formData.responsible}
                onChange={(e) => handleInputChange('responsible', e.target.value)}
                placeholder="Responsável pelo contrato"
                disabled={loading}
                className={errors.responsible ? 'border-red-500' : ''}
              />
              {errors.responsible && (
                <p className="text-sm text-red-500">{errors.responsible}</p>
              )}
            </div>

            {/* Data de início */}
            <div className="space-y-2">
              <label htmlFor="startDate" className="text-sm font-medium">
                Data de Início *
              </label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate.toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('startDate', new Date(e.target.value))}
                disabled={loading}
                className={errors.startDate ? 'border-red-500' : ''}
              />
              {errors.startDate && (
                <p className="text-sm text-red-500">{errors.startDate}</p>
              )}
            </div>

            {/* Data de fim */}
            <div className="space-y-2">
              <label htmlFor="endDate" className="text-sm font-medium">
                Data de Fim *
              </label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate.toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('endDate', new Date(e.target.value))}
                disabled={loading}
                className={errors.endDate ? 'border-red-500' : ''}
              />
              {errors.endDate && (
                <p className="text-sm text-red-500">{errors.endDate}</p>
              )}
            </div>

            {/* Descrição */}
            <div className="md:col-span-2 space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Descrição
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Descrição detalhada do contrato (mínimo 10 caracteres)"
                disabled={loading}
                rows={3}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <div className="flex justify-between items-center">
                <div>
                  {errors.description && (
                    <p className="text-sm text-red-500">{errors.description}</p>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {formData.description.length}/10 caracteres
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Salvando...' : contract ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
