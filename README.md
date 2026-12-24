# job-search-skills

Três skills para o [Claude Code](https://code.claude.com) em português, que ajudam a procurar vagas, se candidatar e falar com recrutadores. Os cargos, locais e respostas vêm dos seus arquivos, não das skills.

| Skill | O que faz |
|---|---|
| `job-publi-scraper` | Procura vagas em publicações do LinkedIn (até 7 dias), na Gupy e em sites de empresas, dá nota de aderência e descarta repetidas. Só pesquisa. |
| `easy-apply-helper` | Preenche e envia as candidaturas que você autorizar, com no mínimo 1 minuto entre envios no LinkedIn. Também ajuda nos testes de fit cultural. |
| `rh-introductor` | Escreve mensagens curtas para recrutadores. Só envia com o seu ok. |

## Limites
- Não inventam experiência: usam só o que está no `perfil.md`.
- Param em senha, documento, CAPTCHA, criação de conta e perguntas de diversidade.
- Não fazem testes técnicos, de código, de idioma ou de raciocínio.
- O LinkedIn restringe automação e pode limitar a conta. Use com moderação e por sua conta e risco.

## Requisitos
Claude Code e a extensão Claude in Chrome, com você já logado nos sites. O Node 22 ou mais novo é opcional, só para a busca direta em sites de empresas.

## Instalação
Na pasta do repositório, em PowerShell:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Copy-Item -Recurse skills\* "$HOME\.claude\skills\"
New-Item -ItemType Directory -Force "$HOME\busca-de-vagas"
Copy-Item exemplo\perfil.example.md "$HOME\busca-de-vagas\perfil.md"
Copy-Item exemplo\vagas.example.csv "$HOME\busca-de-vagas\vagas.csv"
Copy-Item exemplo\filtros.example.json "$HOME\busca-de-vagas\filtros.json"
```

O `Copy-Item` substitui skills de mesmo nome e os arquivos de mesmo nome em `busca-de-vagas`. Se já usa as skills, copie só o que faltar.

No macOS ou Linux, copie os mesmos arquivos para `~/.claude/skills/` e `~/busca-de-vagas/`.

Depois:
1. Preencha o `perfil.md`. As skills só afirmam o que está nele.
2. Ajuste o `filtros.json`, que vem com exemplos de DevOps, SRE e MLOps no Brasil.
3. Opcional, para a busca em sites de empresas:

```powershell
npm ci --ignore-scripts --prefix "$HOME\.claude\skills\job-publi-scraper\scripts"
```

As empresas consultadas ficam em `scripts/empresas.json`, dentro da skill. A lista é só um ponto de partida: troque pelas que interessam a você.

## Uso
- "Procure vagas em publicações"
- "Aplique nas vagas 1 e 3"
- "Ache os testes de fit cultural no meu e-mail"
- "A recrutadora me perguntou isto: ..."

## Planilha
As skills registram tudo em `~/busca-de-vagas/vagas.csv`, que abre no Excel. Se o arquivo não existir, elas criam. Feche-o no Excel antes de usar as skills, para não bloquear a gravação.

## Qual modelo usar
As skills usam o modelo ativo na sessão. Para trocar, use `/model` ou o seletor do aplicativo. Sugestão, sem comparação formal entre modelos:

| Skill | Modelo |
|---|---|
| `job-publi-scraper` | Sonnet: lê muitas páginas |
| `rh-introductor` | Sonnet |
| `easy-apply-helper` | O mais capaz do seu plano: envia dados em seu nome |

## Privacidade
`perfil.md`, `vagas.csv` e `fit-cultural.md` têm dados pessoais. O `.gitignore` já os bloqueia; não os envie para o repositório.

## Inspirações
Ideias de fluxo e limites de mensagem vieram de [Murage](https://github.com/ferroxlabs/murage), [autopilot-jobsearch](https://github.com/madvil2/autopilot-jobsearch) e [JobPilot](https://github.com/suxrobgm/jobpilot). O texto das skills é próprio. A busca em sites de empresas usa o pacote [@chrisdothtml/job-scraper](https://www.npmjs.com/package/@chrisdothtml/job-scraper) (MIT).

## Licença
[MIT](LICENSE)
