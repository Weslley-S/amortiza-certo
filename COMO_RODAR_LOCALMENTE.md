# Como Rodar o Projeto Localmente — Amortiza Certo

Este guia reúne todos os comandos e URLs para executar, testar e validar o projeto **Amortiza Certo** (Astro SSG + Preact + Tailwind CSS + Vitest) no seu computador.

---

## 1. Pré-requisitos

* **Node.js:** versão **20 ou superior** (recomendado Node 20 LTS)
* **npm:** instalado junto com o Node.js

Para conferir as versões instaladas no terminal:

```powershell
node -v
npm -v
```

---

## 2. Abrir o Terminal na Pasta do Projeto

Acesse o diretório raiz do projeto no PowerShell ou Terminal do VS Code:

```powershell
cd "c:\Users\Weslley\Documents\Projetos\Renda extra"
```

---

## 3. Instalar as Dependências (primeira vez ou após `git pull`)

```powershell
npm install
```

---

## 4. Executar o Projeto no Navegador

### Opção A: Modo Desenvolvimento (recomendado para programar)
Inicia o servidor local com recarregamento automático (*hot reload*) ao salvar arquivos:

```powershell
npm run dev
```

### Opção B: Modo Pré-visualização de Produção (build estático igual ao da Cloudflare)
Compila os arquivos HTML/CSS/JS finais para a pasta `dist/` e sobe um servidor local para testá-los:

```powershell
npm run build
npm run preview
```

> **Observação para Windows (caso ocorra erro `EPERM` de telemetria do Astro):**  
> Caso o terminal bloqueie a gravação de telemetria em `AppData`, execute com a variável de ambiente desativando a telemetria:
> ```powershell
> $env:ASTRO_TELEMETRY_DISABLED='1'; npm run build
> ```

---

## 5. URLs Disponíveis Localmente

Com o servidor rodando (`npm run dev` ou `npm run preview`), abra **http://localhost:4321/** no navegador:

### Ferramentas e Simuladores
* **Simulador Principal (Amortização):** http://localhost:4321/
* **Alugar ou Financiar:** http://localhost:4321/alugar-ou-financiar *(disponível após concluir a Sprint 8)*

### Central Educativa (`/guias`)
* **Índice de Guias:** http://localhost:4321/guias
* **Amortizar ou Investir:** http://localhost:4321/guias/amortizar-ou-investir
* **TR, IPCA ou Poupança:** http://localhost:4321/guias/tr-ipca-ou-poupanca
* **O que é CET:** http://localhost:4321/guias/o-que-e-cet-financiamento
* **Portabilidade de Financiamento:** http://localhost:4321/guias/portabilidade-financiamento-imobiliario
* **Custos Ocultos da Compra do Imóvel:** http://localhost:4321/guias/custos-ocultos-compra-imovel

### Guias Rápidos de Amortização (com simulador integrado)
* **Tabela SAC vs. Price:** http://localhost:4321/tabela-sac-vs-price
* **Amortizar Prazo ou Parcela:** http://localhost:4321/amortizar-prazo-ou-parcela
* **Amortizar com FGTS:** http://localhost:4321/amortizar-com-fgts

### Páginas Institucionais e Arquivos Técnicos
* **Sobre:** http://localhost:4321/sobre
* **Contato:** http://localhost:4321/contato
* **Termos de Uso:** http://localhost:4321/termos-de-uso
* **Política de Privacidade:** http://localhost:4321/politica-de-privacidade
* **Sitemap XML:** http://localhost:4321/sitemap-index.xml
* **Robots / Ads.txt:** http://localhost:4321/robots.txt e http://localhost:4321/ads.txt

---

## 6. Comandos de Testes e Verificação de Código

* **Rodar suíte de testes unitários (Vitest):**
  ```powershell
  npm run test
  ```
* **Rodar testes em modo contínuo (watch):**
  ```powershell
  npm run test:watch
  ```
* **Verificar tipagem TypeScript:**
  ```powershell
  npx tsc --noEmit
  ```

---

## 7. Encerrar o Servidor Local

No terminal onde o `npm run dev` ou `npm run preview` estiver rodando, pressione **`Ctrl + C`** (e confirme com `S` / `Y` se o PowerShell perguntar).
