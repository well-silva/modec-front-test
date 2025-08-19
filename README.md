# 📋 Modec Front Test - Sistema de Gestão de Contratos

Sistema completo de gestão de contratos desenvolvido com React 19, TypeScript e Vite. Interface moderna e responsiva para gerenciar contratos com funcionalidades CRUD completas, filtros avançados e notificações.

## ✨ Funcionalidades

- 🆕 **Criar novos contratos** com formulário validado
- 📋 **Visualizar lista de contratos** com paginação
- ✏️ **Editar contratos existentes** 
- 🗑️ **Excluir contratos** com confirmação
- 🔍 **Filtros avançados** (busca, fornecedor, status, categoria, período de datas)
- 📱 **Interface responsiva** adaptada para desktop e mobile
- 🔔 **Notificações toast** para feedback de ações
- 🎨 **Design moderno** com shadcn/ui e Tailwind CSS

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.1.1** - Biblioteca de interface de usuário
- **TypeScript 5.8.3** - Tipagem estática
- **Vite 7.1.2** - Bundler e servidor de desenvolvimento
- **Tailwind CSS 4.1.12** - Framework CSS utilitário
- **shadcn/ui** - Componentes de interface
- **Axios 1.11.0** - Cliente HTTP para API
- **Sonner 2.0.7** - Notificações toast
- **Lucide React 0.540.0** - Ícones

### Ferramentas de Desenvolvimento
- **ESLint 9.33.0** - Linter de código
- **TypeScript ESLint** - Linting específico para TypeScript

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (versão lts ou 22.18)
- **npm** (versão 8.0.0 ou superior) ou **yarn**

## 🚀 Instalação e Execução

### 1. Clone o repositório
```bash
git clone https://github.com/well-silva/modec-front-test.git
cd modec-front-test
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure a API
O sistema se conecta com uma API local em `http://localhost:3000`. Certifique-se de que sua API backend esteja rodando neste endereço.

**Endpoints esperados:**
- `GET /contracts` - Listar contratos com filtros e paginação
- `POST /contracts` - Criar novo contrato
- `PUT /contracts/:id` - Atualizar contrato
- `DELETE /contracts/:id` - Excluir contrato

### 4. Execute o projeto
```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:5173**

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── contracts/       # Componentes específicos de contratos
│   │   ├── ContractFilters.tsx
│   │   ├── ContractForm.tsx
│   │   ├── ContractTable.tsx
│   │   └── ContractView.tsx
│   └── ui/              # Componentes base do shadcn/ui
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── pagination.tsx
│       └── select.tsx
├── hooks/               # Hooks customizados
│   └── useContracts.ts
├── lib/                 # Utilitários
│   └── utils.ts
├── pages/               # Páginas da aplicação
│   └── ContractsPage.tsx
├── services/            # Serviços de API
│   └── contractsService.ts
├── types/               # Definições de tipos TypeScript
│   └── contract.ts
├── App.tsx             # Componente principal
├── main.tsx            # Ponto de entrada
└── index.css           # Estilos globais
```

## 🎯 Funcionalidades Detalhadas

### Gestão de Contratos
- **Criar**: Formulário com validação de campos obrigatórios
- **Listar**: Tabela responsiva com informações organizadas
- **Editar**: Pré-preenchimento dos dados existentes
- **Excluir**: Modal de confirmação para evitar exclusões acidentais
- **Visualizar**: Modal somente leitura com todos os detalhes

### Sistema de Filtros
- **Busca geral**: Por título, fornecedor ou descrição
- **Filtro por fornecedor**: Campo específico para filtrar por fornecedor
- **Filtro por status**: Pendente, Ativo, Expirado, Cancelado, Concluído
- **Filtro por categoria**: Campo livre para categoria
- **Período de datas**: Range de datas com validação

### Paginação
- **Controles sempre visíveis**: Botões de navegação sempre presentes
- **Informações detalhadas**: "Mostrando X até Y de Z resultados"
- **Navegação intuitiva**: Botões "Anterior" e "Próximo"

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento - inicia servidor local com hot reload
npm run dev

# Build - gera build de produção
npm run build

# Linting - verifica qualidade do código
npm run lint

# Preview - visualiza build de produção localmente
npm run preview
```

## 🎨 Personalização

### Temas
O projeto utiliza o sistema de temas do Tailwind CSS com variáveis CSS customizáveis.

### Componentes
Todos os componentes seguem o padrão do shadcn/ui e podem ser facilmente customizados editando os arquivos em `src/components/ui/`.

## 🐛 Solução de Problemas

### API não conecta
- Verifique se a API está rodando em `http://localhost:3000`
- Confirme se os endpoints estão respondendo corretamente
- Verifique o console do navegador para erros de CORS

### Dependências
```bash
# Limpar cache e reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

### Build
```bash
# Verificar se há erros de TypeScript
npm run build
```

## 📝 Notas de Desenvolvimento

- **Validação de formulários**: Campos obrigatórios e validações customizadas
- **Tratamento de erros**: Toasts informativos para feedback ao usuário
- **Estado de loading**: Indicadores visuais durante operações assíncronas
- **Responsividade**: Interface adaptada para diferentes tamanhos de tela

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

**Desenvolvido com ❤️ para o teste técnico da Modec**
