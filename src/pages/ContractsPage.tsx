import { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ContractFiltersComponent } from '../components/contracts/ContractFilters';
import { ContractTable } from '../components/contracts/ContractTable';
import { ContractForm } from '../components/contracts/ContractForm';
import { ContractView } from '../components/contracts/ContractView';
import { useContracts } from '../hooks/useContracts';
import type { Contract, ContractFilters, ContractFormData } from '../types/contract';
import { Plus } from 'lucide-react';

export function ContractsPage() {
  const {
    fetchContracts,
    loading,
    createContract,
    updateContract,
    deleteContract,
  } = useContracts();

  const [filters, setFilters] = useState<ContractFilters>({
    page: 1,
    limit: 10,
    search: '',
    supplier: '',
    status: '',
    category: '',
  });

  const [contractsData, setContractsData] = useState<{
    data: Contract[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>({
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Buscar contratos quando os filtros mudarem
  useEffect(() => {
    const loadContracts = async () => {
      const result = await fetchContracts(filters);
      setContractsData(result);
    };

    loadContracts();
  }, [filters, fetchContracts]);

  const handleFiltersChange = (newFilters: ContractFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleCreateContract = () => {
    setSelectedContract(null);
    setIsEditing(false);
    setFormOpen(true);
  };

  const handleEditContract = (contract: Contract) => {
    setSelectedContract(contract);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleViewContract = (contract: Contract) => {
    setSelectedContract(contract);
    setViewOpen(true);
  };

  const handleDeleteContract = async (contractId: number) => {
    try {
      await deleteContract(contractId);
      // Recarregar a lista após exclusão
      const result = await fetchContracts(filters);
      setContractsData(result);
    } catch (error) {
      // Toast de erro já exibido no serviço
      console.error('Erro ao excluir contrato:', error);
    }
  };

  const handleSubmitForm = async (data: ContractFormData) => {
    try {
      if (isEditing && selectedContract) {
        await updateContract(selectedContract.id, data);
      } else {
        await createContract(data);
      }
      // Recarregar a lista após criar/editar
      const result = await fetchContracts(filters);
      setContractsData(result);
      
      // Fechar o formulário após sucesso
      setFormOpen(false);
    } catch (error) {
      // Toast de erro já exibido no serviço
      console.error('Erro ao salvar contrato:', error);
      throw error;
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Contratos</h1>
          <p className="text-gray-600">
            Gerencie todos os seus contratos em um só lugar
          </p>
        </div>
        <Button onClick={handleCreateContract} disabled={loading}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Contrato
        </Button>
      </div>

      {/* Filtros */}
      <ContractFiltersComponent
        onFiltersChange={handleFiltersChange}
        loading={loading}
      />

      {/* Tabela de contratos */}
      <Card>
        <CardHeader>
          <CardTitle>
            Contratos ({contractsData.total})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ContractTable
              contracts={contractsData.data}
              loading={loading}
              onEdit={handleEditContract}
              onDelete={handleDeleteContract}
              onView={handleViewContract}
            />

            {/* Paginação Simples */}
            {contractsData.total > 0 && (
              <div className="flex items-center justify-between px-2">
                <div className="flex-1 text-sm text-muted-foreground">
                  Mostrando {((contractsData.page - 1) * contractsData.limit) + 1} até {Math.min(contractsData.page * contractsData.limit, contractsData.total)} de {contractsData.total} resultados
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(contractsData.page - 1)}
                    disabled={contractsData.page <= 1 || loading}
                  >
                    Anterior
                  </Button>
                  <span className="flex items-center gap-1">
                    <span className="text-sm font-medium">
                      Página {contractsData.page} de {contractsData.totalPages || 1}
                    </span>
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(contractsData.page + 1)}
                    disabled={contractsData.page >= (contractsData.totalPages || 1) || loading}
                  >
                    Próximo
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Formulário de contrato */}
      <ContractForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleSubmitForm}
        contract={isEditing ? (selectedContract ?? undefined) : undefined}
        loading={loading}
      />

      {/* Visualização de contrato */}
      <ContractView
        open={viewOpen}
        onOpenChange={setViewOpen}
        contract={selectedContract}
      />
    </div>
  );
}
