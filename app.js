import { createApp, ref, computed, onMounted } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js';
import { createRouter, createWebHashHistory } from 'https://unpkg.com/vue-router@4/dist/vue-router.esm-browser.prod.js';

/* --- util: storage layer --- */
const KEY = 'conecta-norte.services.v1';
const storage = {
  all(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]'); }catch{ return []; } },
  save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
};

/* --- Components --- */
const Home = {
  name:'Home',
  setup(){
    const q = ref('');
    const services = ref(storage.all());
    const filtered = computed(()=>{
      const term = q.value.trim().toLowerCase();
      if(!term) return services.value;
      return services.value.filter(s =>
        [s.nome, s.categoria, s.descricao, s.bairro].join(' ').toLowerCase().includes(term)
      );
    });
    const remove = (id)=>{
      const next = services.value.filter(s=>s.id!==id);
      services.value = next; storage.save(next);
    };
    return { q, services, filtered, remove };
  },
  template: `
    <section class="grid">
      <div class="card" style="grid-column: span 12;">
        <h1 style="margin:0 0 .5rem 0">Encontre serviços</h1>
        <p style="margin:0 0 1rem 0;color:var(--muted)">Pesquise por categoria, bairro ou palavra-chave.</p>
        <label class="sr-only" for="q">Pesquisar</label>
        <input id="q" class="input" v-model="q" placeholder="Ex.: eletricista, manicure, Centro..." />
      </div>
      <div class="card" style="grid-column: span 12;">
        <div v-if="!filtered.length" class="empty">
          Nenhum serviço encontrado. <a href="#/cadastrar">Cadastre o primeiro!</a>
        </div>
        <div v-else class="list">
          <article class="item card" v-for="s in filtered" :key="s.id" :aria-labelledby="'t-'+s.id">
            <header>
              <h3 :id="'t-'+s.id" style="margin:.25rem 0 .25rem 0">{{ s.nome }}</h3>
              <div class="meta">
                <span class="badge"><span class="material-symbols-rounded" aria-hidden="true">category</span>{{ s.categoria }}</span>
                <span class="badge"><span class="material-symbols-rounded" aria-hidden="true">location_on</span>{{ s.bairro }}</span>
              </div>
            </header>
            <p style="margin:.25rem 0 0 0">{{ s.descricao }}</p>
            <div style="display:flex; gap:.5rem; margin-top:.75rem; flex-wrap:wrap">
              <a class="btn btn-primary" target="_blank" rel="noopener" :href="'https://wa.me/55'+s.whats.replace(/\D/g, '')">
                <span class="material-symbols-rounded" aria-hidden="true">chat</span> WhatsApp
              </a>
              <router-link class="btn btn-ghost" :to="'/servico/'+s.id">Detalhes</router-link>
              <button class="btn btn-ghost" @click="remove(s.id)" aria-label="Remover serviço">
                <span class="material-symbols-rounded" aria-hidden="true">delete</span> Remover
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  `
};

const Cadastrar = {
  name:'Cadastrar',
  setup(){
    const form = ref({ nome:'', categoria:'', bairro:'', whats:'', descricao:'' });
    const categorias = ['Beleza', 'Construção', 'Educação', 'Saúde', 'Tecnologia', 'Outros'];
    const bairros = ['Centro', 'Zona Norte', 'Zona Sul', 'Zona Leste', 'Zona Oeste'];
    const salvar = ()=>{
      // validação simples
      if(!form.value.nome || !form.value.categoria || !form.value.whats){
        alert('Preencha pelo menos Nome, Categoria e WhatsApp.');
        return;
      }
      const lista = storage.all();
      const novo = { ...form.value, id: crypto.randomUUID(), criadoEm: new Date().toISOString() };
      lista.unshift(novo);
      storage.save(lista);
      window.location.hash = '#/';
    };
    return { form, categorias, bairros, salvar };
  },
  template: `
    <section class="grid">
      <div class="card" style="grid-column: span 12;">
        <h2 style="margin:0 0 1rem 0">Cadastrar serviço</h2>
        <form @submit.prevent="salvar" class="grid" aria-describedby="dica">
          <div style="grid-column: span 12;">
            <label for="nome">Nome do serviço</label>
            <input id="nome" class="input" v-model="form.nome" placeholder="Ex.: Manicure da Ana" required />
          </div>
          <div style="grid-column: span 6;">
            <label for="categoria">Categoria</label>
            <select id="categoria" class="select" v-model="form.categoria" required>
              <option value="" disabled>Selecione</option>
              <option v-for="c in categorias" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>
          <div style="grid-column: span 6;">
            <label for="bairro">Bairro</label>
            <select id="bairro" class="select" v-model="form.bairro">
              <option value="" disabled>Selecione</option>
              <option v-for="b in bairros" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>
          <div style="grid-column: span 6;">
            <label for="whats">WhatsApp (somente números)</label>
            <input id="whats" class="input" v-model="form.whats" inputmode="numeric" placeholder="67999999999" required />
          </div>
          <div style="grid-column: span 12;">
            <label for="descricao">Descrição</label>
            <textarea id="descricao" class="textarea" v-model="form.descricao" rows="4" placeholder="Fale sobre o serviço, horários, valores..."></textarea>
          </div>
          <p id="dica" class="sr-only">Campos obrigatórios: Nome, Categoria e WhatsApp.</p>
          <div style="grid-column: span 12; display:flex; gap:.5rem; flex-wrap:wrap">
            <button class="btn btn-primary" type="submit">Salvar</button>
            <router-link class="btn btn-ghost" to="/">Cancelar</router-link>
          </div>
        </form>
      </div>
    </section>
  `
};

const Sobre = {
  name:'Sobre',
  template: `
    <section class="grid">
      <div class="card" style="grid-column: span 12;">
        <h2>Sobre o projeto</h2>
        <p>O <strong>Conecta Norte</strong> é uma aplicação web didática criada para o Projeto Integrador. Permite que
        pessoas cadastrem e encontrem serviços locais, com contato facilitado via WhatsApp.</p>
        <ul>
          <li>Framework: <code>Vue 3</code> + <code>Vue Router</code> via CDN</li>
          <li>Acessibilidade: navegação por teclado, contraste, landmarks semânticos</li>
          <li>Responsividade: layout fluido, grid adaptativo e tipografia elástica</li>
          <li>Persistência: <code>localStorage</code> (sem backend)</li>
        </ul>
      </div>
    </section>
  `
};

const Detalhe = {
  name:'Detalhe',
  setup(_, { attrs }){
    const id = VueRouter.useRoute().params.id;
    const s = ref(null);
    onMounted(()=>{
      s.value = storage.all().find(x=>x.id===id) || null;
    });
    return { s };
  },
  template: `
    <section class="grid">
      <div class="card" style="grid-column: span 12;">
        <router-link class="btn btn-ghost" to="/">
          <span class="material-symbols-rounded" aria-hidden="true">arrow_back</span> Voltar
        </router-link>
      </div>
      <article v-if="s" class="card" style="grid-column: span 12;">
        <header>
          <h2 style="margin:.25rem 0">{{ s.nome }}</h2>
          <div class="meta">
            <span class="badge"><span class="material-symbols-rounded" aria-hidden="true">category</span>{{ s.categoria }}</span>
            <span class="badge"><span class="material-symbols-rounded" aria-hidden="true">location_on</span>{{ s.bairro || '—' }}</span>
          </div>
        </header>
        <p style="margin:.5rem 0 1rem">{{ s.descricao || 'Sem descrição.' }}</p>
        <a class="btn btn-primary" target="_blank" :href="'https://wa.me/55'+s.whats.replace(/\D/g, '')">
          <span class="material-symbols-rounded" aria-hidden="true">chat</span> Conversar no WhatsApp
        </a>
      </article>
      <div v-else class="card" style="grid-column: span 12;">
        <p>Serviço não encontrado.</p>
      </div>
    </section>
  `
};

/* --- Router --- */
const routes = [
  { path: '/', component: Home },
  { path: '/cadastrar', component: Cadastrar },
  { path: '/sobre', component: Sobre },
  { path: '/servico/:id', component: Detalhe, props:true },
];
const router = createRouter({ history: createWebHashHistory(), routes });

/* --- App --- */
const App = { template:'<router-view />' };
createApp(App).use(router).mount('#app');
