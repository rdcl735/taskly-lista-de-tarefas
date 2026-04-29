# Taskly - Lista de Tarefas Moderna

Taskly é um gerenciador de tarefas premium e minimalista, focado em uma experiência de usuário fluida e design sofisticado. Inspirado nas interfaces móveis do ChatGPT e Gemini, ele oferece uma gestão de tarefas poderosa com persistência em nuvem via Supabase.

## 🚀 Funcionalidades

- **Design Premium**: Interface minimalista com "Dark Mode" profundo (#09090B), tipografia moderna e animações fluidas.
- **Calendário Dinâmico**: Visualização expandida, marcação de dias com indicadores de prioridade e navegação por meses.
- **Persistência Supabase**: Sincronização em tempo real das suas tarefas na nuvem.
- **Autenticação Segura**: Fluxo completo de Login e Registro.
- **Organização Inteligente**: Filtros por status, categorias e níveis de prioridade.
- **Data Picker Integrado**: Seleção de datas profissional e intuitiva.

## 🛠️ Tecnologias

- **Frontend**: React (Vite)
- **Estilização**: Tailwind CSS + Framer Motion
- **Backend/Auth**: Supabase
- **Datas**: date-fns + react-datepicker
- **Ícones**: Lucide React

## 📦 Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/rdcl735/taskly-lista-de-tarefas.git
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env`:
     ```bash
     cp .env.example .env
     ```
   - Insira suas credenciais do Supabase (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`).

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 🔐 Segurança

Este projeto utiliza variáveis de ambiente para gerenciar chaves de API. O arquivo `.gitignore` está configurado para impedir que segredos sejam expostos publicamente. Nunca compartilhe seu arquivo `.env`.

---
Desenvolvido com ❤️ por Antigravity.
