# Deutsch Verben - Funcionalidades do Sistema

Este documento descreve todas as funcionalidades implementadas no aplicativo **Deutsch Verben**, uma plataforma gamificada de aprendizado contínuo para verbos em alemão.

## 1. Banco de Dados e Categorização
O sistema conta com um catálogo robusto categorizado por nível (CEFR), de **A1 a C2**, contendo as seguintes informações detalhadas para cada verbo:
- **Infinitivo**, **Tradução**, **Präteritum** e **Partizip II** (com auxiliar).
- **Exemplo** contextual de uso em uma frase.
- **Suporte a Trennbare Verben (Verbos Separáveis):** Identificação nativa para verbos que se dividem na frase (ex: `anrufen`), contendo a forma separada, prefixo destacado e exemplo extra de aplicação separada.

## 2. Modos de Estudo Interativos
O aprendizado não se limita mais a apenas leitura; o app oferece três dinâmicas distintas para treinar diferentes memórias:
- **Flashcards (3D):** Modo principal com cartas virtuais (frente/verso). Virar a carta revela as conjugações e permite autoavaliação (Já sei / Ainda não sei).
- **Modo Quiz:** Teste de múltipla escolha focado no reconhecimento passivo da tradução correta sob demanda.
- **Modo Escrita (Active Recall):** Treino ativo onde o usuário deve digitar a tradução exata do verbo. Possui verificação tolerante a pequenos erros de digitação (Levenshtein distance) classificando o erro como "quase" (almost) e teclado virtual em tela com os caracteres especiais alemães (`ä`, `ö`, `ü`, `ß`).
- **Desafios Bônus de Separáveis:** Se o verbo for um *Trennbar*, ao acertar a pergunta principal nos modos Quiz ou Escrita, o sistema engaja um desafio extra interativo em tempo real para identificar e posicionar o prefixo corretamente no fim da frase no tempo *Präsens*.

## 3. Gestão de Domínio e Gamificação (Streaks)
- Ao invés de uma marcação simples, o app acompanha **ofensivas (streaks)** individuais por verbo.
- **Níveis de Proficiência:** Começa sem streak, passa para 1x, 2x e, ao chegar em 3 acertos seguidos no modo Flashcard, o verbo recebe o badge de **Dominado** (aprendido em definitivo). Errar a avaliação zera sua ofensiva imediatamente para forçar consolidação real.
- Todo o progresso, cliques e streaks são persistidos localmente via `localStorage`.

## 4. Estatísticas de Sessão Avançadas
- O sistema registra e cruza todos os dados diários de estudo do aluno debaixo dos panos.
- **Painel de Estatísticas:** Um modal visual detalhado exibindo:
  - Quantidade de verbos estudados hoje.
  - Precisão geral de acertos (%) e taxa absoluta de erros.
  - **Ofensiva Diária:** Quantos dias seguidos o usuário está utilizando o app.
  - Progresso global nos Verbos Separáveis.
- Desempenho granular apresentando barras de progresso (Verde/Vermelho) da taxa de acertos **separadas individualmente por cada nível CEFR**.

## 5. Hub de Revisão: Aba "Aprendidos"
- Uma tela inteiramente dedicada ao acervo pessoal de vocabulário já dominado.
- **Painel de Métricas:** Cards condensados no topo mostrando:
  - Total geral de verbos aprendidos.
  - Nível CEFR em que o usuário mais tem proficiência (nível dominante).
  - O verbo absoluto com maior histórico de revisões totais da conta.
- **Filtros e Buscas:** Barra de pesquisa digitável em tempo real, seleção por nível, e ordenação inteligente (Mais revisados, Aprendidos recentemente, ou Ordem alfabética).

## 6. Ferramentas Práticas (Favoritos e Integrações)
- **Sistema de Favoritos:** O usuário pode "estrelar" (⭐) qualquer verbo difícil durante os estudos para revisá-lo focado usando o filtro de "Favoritos" no topo da página.
- **Exportação para Anki:** Um clique exporta o escopo de estudos atual (ex: todos do B1, ou apenas Favoritos) para um arquivo CSV no formato exato importável pelo famoso aplicativo de memorização espaçada **Anki** (incluindo tags e estrutura frente/verso corretas).

## 7. Experiência de Uso e Acessibilidade
- **Áudio Integrado (TTS):** Utiliza a API nativa `SpeechSynthesis` do navegador para ditar a pronúncia alemã exata. Possui também feedback sonoro ("plim") customizado via frequências do Web-audio API ao acertar cards.
- **Atalhos de Teclado:** Controle de usabilidade relâmpago por atalhos (`Espaço` para virar, `Setas` laterais para navegar, números `1` e `2` para as respostas).
- **Responsividade Padrão Ouro (Mobile-first):** Interface milimetricamente lapidada para celulares pequenos a telas ultrawides. Áreas de toque de dedão (44px) ajustadas, prevenção de "zoom" problemático no iOS, reordenação de grids para empilhamentos responsivos fluidos.
- **Design Premium:** Aplicação das melhores práticas modernas de design (Glassmorphism), UI sombreada minimalista, uso de sistema de cores inteligente (vermelho/verde padrão, cores de nível graduadas A1-C2, e tons de âmbar laranjado reservado metodicamente para elementos relativos aos Trennbare Verben).
