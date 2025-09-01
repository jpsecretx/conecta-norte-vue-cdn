# Conecta Norte (Vue 3 via CDN)

Plataforma web simples para **cadastrar e buscar serviços locais**, com contato via WhatsApp.

## 🔧 Stack
- **Framework:** Vue 3 + Vue Router (CDN, sem build)
- **Semântica & Acessibilidade:** landmarks (`header/main/footer`), `aria-*`, *skip link*, foco visível
- **Responsivo:** CSS Grid, mobile-first
- **Persistência:** `localStorage` (sem backend)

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



