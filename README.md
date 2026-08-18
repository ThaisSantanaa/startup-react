# ⚡ React + TypeScript + Vite

Template desenvolvido para dar uma base rápida e enxuta na hora de iniciar um projeto React, já com TypeScript, HMR (Hot Module Replacement) via Vite e algumas regras de lint configuradas com o Oxlint.

## 🚀 Sobre o projeto

Este template oferece a configuração mínima necessária para colocar o React para funcionar dentro do Vite, com recarregamento instantâneo (HMR) durante o desenvolvimento e algumas regras do Oxlint já habilitadas.

A ideia é servir como ponto de partida para novos projetos, evitando retrabalho na hora de configurar o ambiente.

## 🎯 Objetivos

- Fornecer uma base pronta para projetos React + TypeScript
- Utilizar o Vite como bundler e servidor de desenvolvimento
- Habilitar HMR para agilizar o ciclo de desenvolvimento
- Configurar lint com Oxlint desde o início
- Permitir fácil expansão para regras de lint com verificação de tipos

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- Vite
- Oxlint
- SWC / Oxc (via plugins oficiais)

## 🔌 Plugins oficiais disponíveis

Atualmente, dois plugins mantidos oficialmente podem ser usados neste template:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) — utiliza o compilador [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) — utiliza o [SWC](https://swc.rs/)

## 🧠 Sobre o React Compiler

Por padrão, o React Compiler **vem desativado** neste template, já que ele pode impactar a performance tanto em desenvolvimento quanto no build. Caso queira habilitá-lo, siga o passo a passo na [documentação oficial](https://react.dev/learn/react-compiler/installation).

## ✅ Deixando o Oxlint mais rigoroso

Se o objetivo é usar esse template em uma aplicação de produção, vale a pena ativar as regras de lint com verificação de tipos. Para isso, instale o pacote `oxlint-tsgolint` e ajuste o arquivo `.oxlintrc.json` da seguinte forma:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

Para conhecer a lista completa de regras e categorias, consulte a [documentação de regras do Oxlint](https://oxc.rs/docs/guide/usage/linter/rules).

## ▶️ Como executar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/ThaisSantanaa/startup-react.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd seu-projeto
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:5173` no navegador.

## 📌 Status do projeto

🚧 Em desenvolvimento — novas configurações e melhorias podem ser adicionadas conforme o projeto evolui.

## 📄 Licença

Este projeto está disponível livremente para consulta, uso e adaptação.