import { useState } from 'react';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { ContractFilters } from '../../types/contract';
import { Search } from 'lucide-react';

interface ContractFiltersProps {
  onFiltersChange: (filters: ContractFilters) => void;
  loading?: boolean;
}

export function ContractFiltersComponent({ onFiltersChange, loading = false }: ContractFiltersProps) {
  const [localFilters, setLocalFilters] = useState<ContractFilters>({
    page: 1,
    limit: 10,
    search: '',
    supplier: '',
    status: '',
    category: '',
  });

  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  // Aplicar filtros quando o usuário clicar no botão buscar
  const handleApplyFilters = () => {
    // Validar se ambas as datas foram selecionadas
    if (dateRange.startDate && !dateRange.endDate) {
      toast.warning('Por favor, selecione a data de fim para completar o período.');
      return;
    }
    
    if (!dateRange.startDate && dateRange.endDate) {
      toast.warning('Por favor, selecione a data de início para completar o período.');
      return;
    }

    const filtersToApply = { ...localFilters };
    
    // Adicionar datas se ambas estiverem preenchidas
    if (dateRange.startDate && dateRange.endDate) {
      const startDate = new Date(dateRange.startDate);
      const endDate = new Date(dateRange.endDate);
      
      // Validar se a data de início não é posterior à data de fim
      if (startDate > endDate) {
        toast.error('A data de início não pode ser posterior à data de fim.');
        return;
      }
      
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);
      
      filtersToApply.startDate = startDate;
      filtersToApply.endDate = endDate;
    }

    console.log('Filtros aplicados:', {
      dateRange,
      startDate: filtersToApply.startDate?.toISOString(),
      endDate: filtersToApply.endDate?.toISOString(),
      startDateFormatted: filtersToApply.startDate?.toISOString().split('T')[0],
      endDateFormatted: filtersToApply.endDate?.toISOString().split('T')[0]
    });

    onFiltersChange(filtersToApply);
  };

  const handleLocalFilterChange = (key: keyof ContractFilters, value: string | number) => {
    setLocalFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleClearFilters = () => {
    const clearedFilters: ContractFilters = {
      page: 1,
      limit: 10,
      search: '',
      supplier: '',
      status: '',
      category: '',
    };
    setLocalFilters(clearedFilters);
    setDateRange({ startDate: '', endDate: '' }); // Limpar range de datas
    onFiltersChange(clearedFilters);
  };

  const handleDateRangeChange = (field: 'startDate' | 'endDate', value: string) => {
    setDateRange(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Busca geral */}
          <div className="space-y-2">
            <label htmlFor="search" className="text-sm font-medium">
              Buscar
            </label>
            <Input
              id="search"
              placeholder="Título, fornecedor ou descrição..."
              value={localFilters.search}
              onChange={(e) => handleLocalFilterChange('search', e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Fornecedor */}
          <div className="space-y-2">
            <label htmlFor="supplier" className="text-sm font-medium">
              Fornecedor
            </label>
            <Input
              id="supplier"
              placeholder="Nome do fornecedor..."
              value={localFilters.supplier}
              onChange={(e) => handleLocalFilterChange('supplier', e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">
              Status
            </label>
            <Select
              value={localFilters.status}
              onValueChange={(value) => handleLocalFilterChange('status', value === 'all' ? '' : value)}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="expired">Expirado</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Categoria */}
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium">
              Categoria
            </label>
            <Input
              id="category"
              placeholder="Categoria..."
              value={localFilters.category}
              onChange={(e) => handleLocalFilterChange('category', e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Período de datas */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Período de datas *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Input
                  type="date"
                  placeholder="Data de início"
                  value={dateRange.startDate}
                  onChange={(e) => handleDateRangeChange('startDate', e.target.value)}
                  disabled={loading}
                  className={dateRange.startDate && !dateRange.endDate ? 'border-orange-500' : ''}
                />
                <span className="text-xs text-gray-500">Data de início</span>
              </div>
              <div>
                <Input
                  type="date"
                  placeholder="Data de fim"
                  value={dateRange.endDate}
                  onChange={(e) => handleDateRangeChange('endDate', e.target.value)}
                  disabled={loading || !dateRange.startDate}
                  min={dateRange.startDate}
                  className={!dateRange.startDate && dateRange.endDate ? 'border-orange-500' : ''}
                />
                <span className="text-xs text-gray-500">Data de fim</span>
              </div>
            </div>
            {(dateRange.startDate && !dateRange.endDate) && (
              <p className="text-xs text-orange-600">
                ⚠️ Selecione a data de fim para completar o período
              </p>
            )}
          </div>

          {/* Itens por página - COMENTADO */}
          {/* <div className="space-y-2">
            <label htmlFor="limit" className="text-sm font-medium">
              Itens por página
            </label>
            <Select
              value={localFilters.limit?.toString()}
              onValueChange={(value) => handleLocalFilterChange('limit', parseInt(value))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div> */}
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <Button 
            onClick={handleApplyFilters}
            disabled={loading}
            className="flex-1 sm:flex-none sm:w-auto"
          >
            <Search className="h-4 w-4 mr-2" />
            Buscar
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleClearFilters}
            disabled={loading}
            className="flex-1 sm:flex-none sm:w-auto"
          >
            Limpar Filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
