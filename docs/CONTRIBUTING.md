# Contribuindo para o DevPort

Obrigado pelo seu interesse em contribuir para o projeto DevPort! Este documento define as diretrizes para garantir que o projeto continue organizado e fácil de manter.

## Como começar

1.  Faça um **Fork** do repositório.
2.  Clone seu fork: `git clone https://github.com/seu-usuario/DevPort.git`.
3.  Crie uma branch para sua funcionalidade: `git checkout -b feature/nova-funcionalidade`.
4.  Instale as dependências: `npm install`.

## Padrões de Código

-   **TypeScript**: Use tipos explicitamente sempre que possível.
-   **Componentes**: Prefira componentes funcionais com Hooks.
-   **Estilização**: Utilize as classes utilitárias conforme definido no projeto (ex: Tailwind CSS ou CSS Modules).
-   **Commits**: Use mensagens de commit claras e em português ou inglês (mantenha a consistência). Ex: `feat: adiciona componente de busca`.

## Workflow de Desenvolvimento

### Adicionando uma nova Página
1. Crie o arquivo em `pages/NomeDaPagina.tsx`.
2. Adicione a rota correspondente no `App.tsx`.
3. Se necessário, adicione o link na `Navbar.tsx`.

### Alterando o Banco de Dados
1. Se você precisar de uma nova tabela ou coluna, atualize o arquivo `types.ts` primeiro.
2. Em seguida, implemente a lógica necessária em `services/database.ts`.
3. Não esqueça de documentar a mudança no `docs/SUPABASE_SETUP.md`.

## Submetendo Mudanças

1.  Certifique-se de que o código compila sem erros: `npm run build`.
2.  Faça o push da sua branch: `git push origin feature/nova-funcionalidade`.
3.  Abra um **Pull Request** descrevendo detalhadamente as mudanças.

---

Sua ajuda é muito bem-vinda para tornar este portfólio ainda melhor!
