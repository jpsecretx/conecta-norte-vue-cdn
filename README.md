# Conecta Norte (Vue 3 via CDN)

Plataforma web simples para **cadastrar e buscar serviços locais**, com contato via WhatsApp.

## 🔧 Stack
- **Framework:** Vue 3 + Vue Router (CDN, sem build)
- **Semântica & Acessibilidade:** landmarks (`header/main/footer`), `aria-*`, *skip link*, foco visível
- **Responsivo:** CSS Grid, mobile-first
- **Persistência:** `localStorage` (sem backend)

## 🚀 Como executar
1. Faça download do repositório (ou do ZIP gerado neste chat).
2. Abra o arquivo `index.html` no navegador (duplo clique já funciona).
3. Cadastre um serviço em **Cadastrar serviço** e teste a busca na página inicial.

> Dica: você pode usar uma extensão de servidor local (Live Server) para *reload* automático, mas não é obrigatório.

## 📁 Estrutura
```
conecta-norte-vue-cdn/
├─ index.html
├─ app.js
├─ assets/
│  └─ styles.css
└─ README.md
```

## 🧩 Decisões de projeto
- **Vue via CDN** para reduzir complexidade e não depender de bundler no ambiente do avaliador.
- **Vue Router** para navegação SPA com rotas hash (`#/rota`), evitando configuração de servidor.
- **LocalStorage** para persistir dados sem backend, suficiente para o escopo acadêmico.
- **HTML semântico** e **acessibilidade**: foco em navegação por teclado, rótulos de formulário, contraste e *skip link*.
- **CSS responsivo**: grid adaptativo e tokens de design (cores, raios, sombras) para consistência.

## ✅ Checklist de requisitos
- [x] Uso de framework (Vue) para web
- [x] HTML semântico e boas práticas de acessibilidade
- [x] CSS responsivo (grid e mobile-first)
- [x] Decisões documentadas neste README
- [x] Publicar no GitHub (guia abaixo)

## 🌐 Publicando no GitHub
```bash
git init
git add .
git commit -m "feat: Conecta Norte (Vue CDN)"
git branch -M main
git remote add origin https://github.com/<seu-usuario>/conecta-norte-vue-cdn.git
git push -u origin main
```

## 🧪 Dados de exemplo (opcional)
Você pode colar este snippet no Console do navegador para popular serviços rapidamente:
```js
localStorage.setItem('conecta-norte.services.v1', JSON.stringify([
  { id: "1", nome: "Manicure da Ana", categoria: "Beleza", bairro: "Centro", whats: "67999999999", descricao: "Atendimento domiciliar, agenda flexível." },
  { id: "2", nome: "Eletricista João", categoria: "Construção", bairro: "Zona Norte", whats: "67988887777", descricao: "Instalações e manutenção." }
]));
```
