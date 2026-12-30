# Deutsch Verben

Plataforma web gamificada desenvolvida em **React**, **TypeScript** e **Vite** para praticar e dominar **verbos em alemão** nos níveis CEFR (**A1 a C2**).

## Acesso

- **Demo ao vivo:** https://deutsch.arthurpadilha.com/

## Funcionalidades

- **Catálogo por nível CEFR (A1–C2):** infinitivo, tradução, *Präteritum*, *Partizip II* (com auxiliar), frases de exemplo e suporte nativo a verbos separáveis (*Trennbare Verben*).
- **Múltiplos modos de estudo:** Flashcards 3D, Quiz, Escrita ativa (*Active Recall* com tolerância via distância de Levenshtein e teclado virtual para `ä`, `ö`, `ü`, `ß`), Conjugação, Preenchimento de Lacunas e Auxiliares.
- **Gamificação e acompanhamento:** streaks individuais por verbo, ofensiva diária, painel de estatísticas detalhado por nível CEFR, favoritos, listas personalizadas e persistência em `localStorage`.
- **Exportação para Anki:** exporte seus verbos e listas para estudo espaçado (`ankiExport.ts`).

Para a documentação completa das funcionalidades, consulte [`FUNCIONALIDADES.md`](./FUNCIONALIDADES.md).

## Tecnologias

- React
- TypeScript
- Vite

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## Licença

Distribuído sob a licença MIT. Consulte [`LICENSE`](./LICENSE) para mais informações.
