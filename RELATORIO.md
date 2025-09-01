# Relatório — Avaliação do Módulo 2 (Desenvolvimento Web com frameworks e HTML/CSS)

**Projeto de Extensão:** Trilhas formativas para aprendizagem online (AMV.130421)  
**Título da ação:** CONECTA NORTE — PLATAFORMA DE SERVIÇOS COMUNITÁRIOS  
**Público-alvo:** Moradores e prestadores de serviços locais  
**Local de realização:** Online

> Este relatório segue o modelo “TEMPLATE DO ESTUDANTE — Avaliação do Módulo 2”, contemplando introdução, objetivos, justificativa, fundamentação, metodologia, resultados preliminares, conclusão e referências. fileciteturn0file0

## Resumo
Aplicação web de código aberto para cadastro e busca de serviços locais, com contato via WhatsApp. O projeto prioriza acessibilidade (landmarks, navegação por teclado, rótulos), responsividade (CSS Grid, mobile-first) e organização com framework Vue 3 (CDN). A solução visa facilitar a conexão entre quem oferece e quem demanda serviços na comunidade, reduzindo barreiras de divulgação.

**Palavras‑chave:** serviços locais; acessibilidade; responsividade; Vue 3; SPA.

## Introdução
A comunicação entre prestadores e moradores muitas vezes ocorre em canais dispersos (grupos, cartazes, indicações). A aplicação **Conecta Norte** centraliza anúncios e busca de serviços, permitindo contato rápido por WhatsApp. Optou-se por **Vue 3** e **Vue Router** via CDN para reduzir a complexidade de build e facilitar a correção do avaliador. A interface adota HTML semântico para melhor acessibilidade e SEO, e CSS responsivo para adaptação a diferentes telas.

## Objetivo geral
Desenvolver uma **aplicação web** responsiva que permita **cadastrar, listar e pesquisar serviços locais**, com contato via WhatsApp, adotando um **framework** para organização do código e boas práticas de acessibilidade.

## Objetivos específicos
1. Definir a estrutura da aplicação e seus componentes (home, cadastro, detalhes e página sobre).  
2. Implementar layout **responsivo** com CSS Grid e tokens de design.  
3. Configurar e integrar o **framework Vue 3** e **Vue Router** para gerenciamento das telas.  
4. Persistir dados no **localStorage** para viabilizar testes sem backend.  
5. Documentar decisões, publicar o repositório no **GitHub** e anexar o link no relatório. fileciteturn0file0

## Justificativa e delimitação do problema
A plataforma atende um problema recorrente de **divulgação** e **descoberta** de serviços. O escopo do módulo foca em **front-end** (sem backend), priorizando clareza arquitetural, acessibilidade e responsividade. A escolha de Vue 3 via CDN oferece **eficiência** (carregamento rápido, baixo setup), **escalabilidade** (componentização) e **boa UX** (navegação SPA).

## Fundamentação teórica (síntese)
- **Frameworks web**: abstraem gerenciamento de estado, componentes e roteamento, promovendo reuso e organização.  
- **Acessibilidade**: uso de landmarks, `aria-*`, foco visível e hierarquia semântica melhora a navegação por leitores de tela e teclado.  
- **Responsividade**: *mobile-first*, CSS Grid e unidades relativas garantem adaptação sem ruptura entre tamanhos de tela.  
- **Boas práticas**: separação de responsabilidades, nomenclatura consistente, validação de formulários e persistência simples para prototipagem.

> As referências completas encontram-se na seção “Referências” conforme NBR 6023:2018. fileciteturn0file0

## Metodologia
### 6.1 Planejamento e Definição do Projeto
- Levantamento de requisitos mínimos: cadastrar, listar, buscar e detalhar serviços; contato por WhatsApp.  
- Tecnologias: **Vue 3** + **Vue Router** (CDN), HTML semântico, CSS Grid, `localStorage`.

### 6.2 Implementação
- Estrutura do código em **componentes** (Home, Cadastrar, Detalhe, Sobre).  
- Estilização **responsiva** com grid adaptativo e tokens (cores/raios/sombras).  
- Integração do **router** e armazenamento **local** (sem servidor).

### 6.3 Publicação e Documentação
- Criação do repositório GitHub, PUSH inicial e **README** com passos de execução e decisões.  
- Inclusão de **licença MIT** e **.gitignore**.

## Resultados preliminares
- Tela inicial com **busca** por palavra-chave e listagem responsiva.  
- Formulário de **cadastro** com validação básica e persistência em localStorage.  
- Página de **detalhes** com atalho para WhatsApp.  
- Página **Sobre** com resumo técnico.  
- Desafios: limitação de persistência local e ausência de backend; próximos passos incluem API real e autenticação.

## Conclusão
O projeto cumpre os requisitos do módulo: uso de **framework**, HTML semântico, **CSS responsivo** e documentação das decisões. A solução demonstrou viabilidade para conectar prestadores e moradores, mantendo baixo custo de adoção. Trabalhos futuros incluem integração com backend e testes automatizados.

## Referências (NBR 6023:2018)
- FREEMAN, Eric; ROBSON, Elisabeth. *Use a Cabeça! HTML e CSS*. Alta Books.  
- KEITH, Jeremy; ANDREWS, Rachel. *HTML5 for Web Designers*. A Book Apart.  
- MARINILLI, Eduardo. *Desenvolvendo Aplicações Web com Vue.js*. Casa do Código.  
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. Disponível em: https://www.w3.org/TR/WCAG22/
