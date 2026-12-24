import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { criarFiltros, ehAfirmativa } from './filtros.mjs';

const config = {
  cargos: ['DevOps', 'SRE', 'engenheiro de plataforma'],
  excluirCargos: ['estágio', 'júnior'],
  locais: ['Brasil', 'Brazil', 'Americas', 'São Paulo'],
  pais: ['Brasil', 'Brazil'],
};
const { ehCargoAlvo, classificarLocal, agruparPorTitulo } = criarFiltros(config);

test('aceita os cargos do filtro sem diferenciar acentos e maiúsculas', () => {
  for (const t of ['Pessoa DEVOPS Sênior', 'SRE - Plataforma', 'Engenheiro de Plataforma']) assert.ok(ehCargoAlvo(t), t);
});
test('recusa cargos excluídos, fora do filtro ou só parecidos', () => {
  for (const t of ['Estagio em DevOps', 'SRE Júnior', 'Product Manager', 'Misread Analyst']) assert.ok(!ehCargoAlvo(t), t);
});
test('classifica o local', () => {
  assert.equal(classificarLocal('Brazil, Remote'), 'compativel');
  assert.equal(classificarLocal('Sao Paulo'), 'compativel');
  assert.equal(classificarLocal('Home Based - Americas'), 'compativel');
  assert.equal(classificarLocal('Remote'), 'verificar');
  assert.equal(classificarLocal('Remote, Global'), 'verificar');
  assert.equal(classificarLocal('Remote - Mexico or US'), null);
});
test('junta anúncios repetidos e prefere o do país do usuário', () => {
  const v = (local) => ({ empresa: 'X', titulo: 'DevOps', local });
  const r = agruparPorTitulo([v('Bogotá'), v('Recife, Brazil'), v('Lima')]);
  assert.equal(r.length, 1); assert.equal(r[0].local, 'Recife, Brazil'); assert.equal(r[0].anuncios, 3);
});
test('marca vaga afirmativa', () => {
  assert.ok(ehAfirmativa('SRE Partner [Vaga Afirmativa para PCD]')); assert.ok(!ehAfirmativa('SRE Partner'));
});
test('recusa filtro inválido', () => {
  assert.throws(() => criarFiltros({ ...config, cargos: [] }), /vazio/);
  assert.throws(() => criarFiltros({ ...config, locais: 'Brasil' }), /locais/);
});
test('o arquivo de exemplo é válido', async () => {
  const exemplo = new URL('../../../exemplo/filtros.example.json', import.meta.url);
  assert.ok(criarFiltros(JSON.parse(await readFile(exemplo, 'utf8'))));
});
