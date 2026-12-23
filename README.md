# job-search-skills

Três skills para o [Claude Code](https://code.claude.com) que ajudam na busca de vagas de tecnologia no Brasil e remotas.

| Skill | O que faz |
|---|---|
| `job-publi-scraper` | Procura vagas em publicações do LinkedIn (até 7 dias), na Gupy e em sites de empresas, dá nota de aderência e descarta repetidas. Só pesquisa. |
| `easy-apply-helper` | Preenche e envia as candidaturas que você autorizar, com no mínimo 1 minuto entre envios no LinkedIn. |
| `rh-introductor` | Escreve mensagens curtas para recrutadores. Só envia com o seu ok. |

## Limites
- Não inventam experiência: usam só o que está no `perfil.md`.
- Param em senha, documento, CAPTCHA, criação de conta e perguntas de diversidade.
- O LinkedIn restringe automação e pode limitar a conta. Use com moderação e por sua conta e risco.

## Requisitos
Claude Code e a extensão Claude in Chrome, com você já logado nos sites.

## Instalação
Na pasta do repositório, em PowerShell:

```powershell
Copy-Item -Recurse skills\* "$HOME\.claude\skills\"
New-Item -ItemType Directory -Force "$HOME\busca-de-vagas"
Copy-Item exemplo\perfil.example.md "$HOME\busca-de-vagas\perfil.md"
Copy-Item exemplo\vagas.example.csv "$HOME\busca-de-vagas\vagas.csv"
```

O `Copy-Item` substitui skills de mesmo nome e um `perfil.md` ou `vagas.csv` já existente nesse destino. Se já usa as skills, copie só o que faltar.

Preencha o `perfil.md` e ajuste os cargos e termos de busca em `skills/job-publi-scraper/SKILL.md`, que vêm voltados a DevOps, SRE e MLOps.

## Uso
- "Procure vagas em publicações"
- "Aplique nas vagas 1 e 3"
- "A recrutadora me perguntou isto: ..."

## Privacidade
`perfil.md` e `vagas.csv` têm dados pessoais. O `.gitignore` já os bloqueia; não os envie para o repositório.

## Inspirações
Ideias de fluxo e limites de mensagem vieram de [Murage](https://github.com/ferroxlabs/murage), [autopilot-jobsearch](https://github.com/madvil2/autopilot-jobsearch) e [JobPilot](https://github.com/suxrobgm/jobpilot). O texto das skills é próprio.
