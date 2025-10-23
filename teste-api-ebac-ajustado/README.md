# Exercício API - Módulo 14 (Thiago)

Este repositório contém uma proposta de solução para o exercício do Módulo 14 - Automação de API (EBAC).

## Pré-requisitos
- Node.js instalado
- Cypress instalado (`npm install` instalará como devDependency)
- Servidor **ServeRest** rodando localmente em `http://localhost:3000` (conforme instrução do exercício)

## Como usar
1. Clone este repositório (ou copie os arquivos para seu repositório no GitHub)
2. Instale dependências:
```bash
npm install
```
3. Inicie o ServeRest em `http://localhost:3000` (siga as instruções do projeto original do exercício)
4. Abra o Cypress para executar os testes visualmente:
```bash
npx cypress open
```
ou execute via CLI:
```bash
npx cypress run
```

## Observações
- Os testes esperam a API em `http://localhost:3000` e endpoints base `/usuarios`.
- Ajuste `cypress.json` caso seu servidor esteja em outra porta ou caminho.
- Se o servidor retornar formatos diferentes (chaves nomeadas de forma distinta), adapte asserções.
