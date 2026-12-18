# Izdajanje različic (release-please)

Različice, CHANGELOG, tagi in GitHub Releasi nastajajo samodejno z
[release-please](https://github.com/googleapis/release-please).
`frontend` in `backend` imata vsak svojo različico in svoj `CHANGELOG.md`.

## Naslovi PR-jev

PR-je združujemo s **squash mergem**, zato naslov PR-ja postane sporočilo
commita na `main`. Naslov mora slediti Conventional Commits (preverja ga
workflow `PR title`):

| Naslov PR-ja | Učinek na različico |
| --- | --- |
| `fix: popravi filter cene` | patch (1.0.0 → 1.0.1) |
| `feat: dodaj iskanje po regiji` | minor (1.0.0 → 1.1.0) |
| `feat!: nov format API odgovora` | major (1.0.0 → 2.0.0) |
| `docs:`, `chore:`, `test:`, `ci:`, `refactor:` | brez nove različice |

Različica se poveča samo paketu, v čigar mapi (`frontend/` ali `backend/`)
so spremembe.

## Potek izdaje

1. Po vsakem mergu na `main` release-please odpre ali posodobi PR
   **chore: release main** z novimi različicami in CHANGELOG-om.
2. Ko želimo izdati, ta PR pregledamo in združimo.
3. Samodejno nastanejo tagi (`backend-v1.1.0`, `frontend-v0.1.0`) in GitHub Releasi.
4. Ob izdaji backenda se v Docker Hub objavi image `rirs-backend:<različica>`.

Obstoječi CI (`ci.yml`) ostaja nespremenjen: `:dev` image ob pushu na `main`,
`:prod` ob pushu na `production`.
