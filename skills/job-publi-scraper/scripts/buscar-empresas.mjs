// Lista vagas abertas nas empresas de empresas.json. Só leitura, sem login.
// Uso: node buscar-empresas.mjs [--json]
import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { criarFiltros, ehAfirmativa } from './filtros.mjs';

process.env.DISABLE_COMPANY_REGISTRY = '1';
for (const nome of ['SERP_API_TOKEN', 'SERPAPI_KEY', 'SERPAPI_API_KEY']) delete process.env[nome]; // sem busca paga
const { createScraper } = await import('@chrisdothtml/job-scraper');

const CAMINHO_FILTROS = join(homedir(), 'busca-de-vagas', 'filtros.json');

async function carregarFiltros() {
  try {
    return criarFiltros(JSON.parse(await readFile(CAMINHO_FILTROS, 'utf8')));
  } catch (erro) {
    console.error(`Não foi possível usar ${CAMINHO_FILTROS}: ${erro.message}\nCopie exemplo/filtros.example.json para lá e ajuste.`);
    process.exit(1);
  }
}

const { agruparPorTitulo, classificarLocal, ehCargoAlvo } = await carregarFiltros();

const PARALELAS = 4;
const LIMITE_MS = 60_000;

const comLimite = (promessa) => {
  let relogio;
  const limite = new Promise((_, rejeitar) => {
    relogio = setTimeout(() => rejeitar(new Error('tempo esgotado')), LIMITE_MS);
  });
  return Promise.race([promessa, limite]).finally(() => clearTimeout(relogio));
};

async function consultar({ nome, scraper, slug }) {
  const fonte = createScraper({ company: nome, scraper, slug });
  try {
    const todas = await comLimite(fonte.getJobsList());
    const vagas = todas
      .filter(({ title }) => ehCargoAlvo(title))
      .map(({ title, location, url }) => ({ empresa: nome, titulo: title.trim(), local: location, situacao: classificarLocal(location, title), afirmativa: ehAfirmativa(title), link: url }))
      .filter(({ situacao }) => situacao);
    return { nome, total: todas.length, vagas: agruparPorTitulo(vagas) };
  } catch (erro) {
    return { nome, erro: erro.message, vagas: [] };
  } finally {
    fonte.dispose();
  }
}

const empresas = JSON.parse(await readFile(new URL('./empresas.json', import.meta.url), 'utf8'));
const fila = [...empresas];
const resultados = [];
await Promise.all(Array.from({ length: PARALELAS }, async () => {
  while (fila.length) resultados.push(await consultar(fila.shift()));
}));

const vagas = resultados.flatMap((r) => r.vagas)
  .sort((a, b) => a.situacao.localeCompare(b.situacao) || a.empresa.localeCompare(b.empresa));
const falhas = resultados.filter((r) => r.erro).map(({ nome, erro }) => ({ nome, erro }));

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ vagas, falhas }, null, 2));
} else {
  for (const v of vagas) console.log([v.situacao, v.empresa, v.titulo + (v.afirmativa ? ' [AFIRMATIVA]' : ''), v.local.slice(0, 80), v.link].join(' | '));
  console.log(`\n${vagas.length} vagas em ${empresas.length - falhas.length} de ${empresas.length} empresas.`);
  for (const f of falhas) console.log(`FALHOU ${f.nome}: ${f.erro}`);
}
process.exitCode = falhas.length === empresas.length ? 1 : 0;
