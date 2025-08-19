import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Badge } from '../ui/badge';
import type { Contract } from '../../types/contract';

interface ContractViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contract: Contract | null;
}

const statusConfig = {
  pending: { label: 'Pendente', variant: 'secondary' as const },
  active: { label: 'Ativo', variant: 'default' as const },
  expired: { label: 'Expirado', variant: 'destructive' as const },
  cancelled: { label: 'Cancelado', variant: 'outline' as const },
  completed: { label: 'Concluído', variant: 'default' as const },
};

export function ContractView({ open, onOpenChange, contract }: ContractViewProps) {
  if (!contract) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateString));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalhes do Contrato</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Fornecedor</h3>
              <p className="mt-1 text-sm text-gray-900">{contract.supplier}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Valor</h3>
              <p className="mt-1 text-sm text-gray-900 font-semibold">
                {formatCurrency(contract.amount)}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Status</h3>
              <div className="mt-1">
                <Badge variant={statusConfig[contract.status].variant}>
                  {statusConfig[contract.status].label}
                </Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Categoria</h3>
              <p className="mt-1 text-sm text-gray-900">{contract.category}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Responsável</h3>
              <p className="mt-1 text-sm text-gray-900">{contract.responsible}</p>
            </div>
          </div>

          {/* Datas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Data de Início</h3>
              <p className="mt-1 text-sm text-gray-900">{formatDate(contract.startDate)}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Data de Fim</h3>
              <p className="mt-1 text-sm text-gray-900">{formatDate(contract.endDate)}</p>
            </div>
          </div>

          {/* Descrição */}
          {contract.description && (
            <div>
              <h3 className="text-sm font-medium text-gray-500">Descrição</h3>
              <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">
                {contract.description}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
