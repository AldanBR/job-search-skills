const AFIRMATIVA = /applicants only|afirmativa|exclusiva para/i;
const ABERTO = /\b(anywhere|worldwide|global)\b/i;
const SO_REMOTO = /^\W*(remote|remoto|home based|distributed)?\W*$/i;
const CAMPOS = ['cargos', 'excluirCargos', 'locais', 'pais'];

export const ehAfirmativa = (titulo) => AFIRMATIVA.test(titulo);

export const normalizar = (texto) =>
  texto.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Procura palavras inteiras, sem diferenciar acentos e maiúsculas. */
const criarBusca = (termos) => {
  const normalizados = termos.map(normalizar).filter(Boolean);
  return (texto) => normalizados.some((termo) => ` ${normalizar(texto)} `.includes(` ${termo} `));
};

function validar(config) {
  for (const campo of CAMPOS) {
    const valor = config?.[campo];
    if (!Array.isArray(valor) || valor.some((termo) => typeof termo !== 'string')) {
      throw new Error(`"${campo}" precisa ser uma lista de textos`);
    }
  }
  if (!config.cargos.length) throw new Error('"cargos" está vazio');
}

export function criarFiltros(config) {
  validar(config);
  const temCargo = criarBusca(config.cargos);
  const temExcluido = criarBusca(config.excluirCargos);
  const temLocal = criarBusca(config.locais);
  const temPais = criarBusca(config.pais);

  const ehCargoAlvo = (titulo) => temCargo(titulo) && !temExcluido(titulo);

  /** 'compativel' = cita um local do filtro; 'verificar' = remoto sem país; null = outro lugar. */
  const classificarLocal = (local, titulo = '') => {
    if (temLocal(`${local} ${titulo}`)) return 'compativel';
    if (ABERTO.test(local) || SO_REMOTO.test(local)) return 'verificar';
    return null;
  };

  /** Junta a mesma vaga anunciada em várias cidades, preferindo a do país do usuário. */
  const agruparPorTitulo = (vagas) => {
    const grupos = new Map();
    for (const vaga of vagas) {
      const chave = normalizar(`${vaga.empresa} ${vaga.titulo}`);
      const atual = grupos.get(chave);
      const preferida = !atual || (temPais(vaga.local) && !temPais(atual.local)) ? vaga : atual;
      grupos.set(chave, { ...preferida, anuncios: (atual?.anuncios ?? 0) + 1 });
    }
    return [...grupos.values()];
  };

  return { ehCargoAlvo, classificarLocal, agruparPorTitulo };
}
