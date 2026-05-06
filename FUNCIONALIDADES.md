# Deutsch Verben - Funcionalidades do Sistema

Este documento descreve todas as funcionalidades atualmente implementadas no aplicativo **Deutsch Verben**, uma plataforma de flashcards interativos para o aprendizado de verbos em alemão.

## 1. Banco de Dados de Verbos Estruturado
O sistema conta com um catálogo de verbos categorizados por nível do Quadro Europeu Comum de Referência para Línguas (CEFR), de **A1 a C2**. Cada verbo no banco de dados contém as seguintes informações detalhadas:
- **Infinitivo** (Infinitiv)
- **Tradução** para o português
- **Präteritum** (passado simples)
- **Partizip II** (particípio passado)
- **Verbo Auxiliar** (haben ou sein)
- **Exemplo** de uso aplicado em uma frase

## 2. Seleção e Filtragem de Nível
- O usuário pode optar por estudar verbos de um **nível específico** (A1, A2, B1, B2, C1, C2) utilizando os botões de seleção no topo da página.
- Existe também a opção "**All**" (Todos) para visualizar todos os verbos disponíveis sem restrição de nível.

## 3. Gestão de Progresso e Persistência
- **Armazenamento Local:** O progresso do usuário (quais verbos já foram aprendidos) é salvo no `localStorage` do navegador. Assim, ao fechar e abrir a página, os dados permanecem intactos.
- **Barra de Progresso:** Um indicador visual (*ProgressBar*) mostra a quantidade de verbos aprendidos em relação ao total de verbos do nível selecionado.
- **Filtro "Ocultar Aprendidos":** Um botão que permite ao usuário focar apenas nos verbos que ainda não domina, ocultando temporariamente os que já foram marcados como "Já sei".

## 4. Flashcards Interativos (3D)
O núcleo do aprendizado ocorre por meio de cartas (flashcards) com design moderno em *Glassmorphism* e animações fluidas em 3D (Framer Motion).
- **Frente da Carta:** Exibe o verbo no infinitivo, o nível do verbo (ex: A1) e um indicativo caso o verbo já tenha sido aprendido. Também contém um botão para ouvir a pronúncia.
- **Verso da Carta:** Revela a tradução, conjugações (Präteritum e Partizip II com seu respectivo verbo auxiliar) e uma frase de exemplo.
- **Interação de Virar:** Clicar na carta revela o seu verso, permitindo o auto-teste e memorização ativa.

## 5. Avaliação de Aprendizado
Ao virar a carta, o usuário deve avaliar seu próprio conhecimento com dois botões:
- **Já sei (Verde):** Marca o verbo como aprendido no sistema, avança automaticamente para a próxima carta e emite um **feedback sonoro** agradável (um "plim").
- **Ainda não sei (Vermelho):** Mantém o verbo na lista de estudos contínuos e avança para a próxima carta.

## 6. Pronúncia em Áudio (Text-to-Speech)
Na frente de cada flashcard, há um ícone de alto-falante. Ao clicar nele, o sistema utiliza a API nativa de `SpeechSynthesis` do navegador para falar o verbo em alemão (voz 'de-DE'), auxiliando no treino de pronúncia.

## 7. Navegação e "Shuffle" (Embaralhar)
- **Avançar/Voltar:** Botões "Próximo" e "Anterior" permitem navegar livremente pela lista de verbos atual.
- **Embaralhar (Shuffle):** Um botão que randomiza a ordem dos flashcards. Muito útil para evitar que o usuário memorize apenas a sequência das cartas em vez do conteúdo.

## 8. Atalhos de Teclado (Keyboard Shortcuts)
Para uma experiência de estudo mais rápida, fluida e focada, o sistema conta com suporte completo a teclado:
- <kbd>Espaço</kbd> ou <kbd>Enter</kbd>: Vira o cartão para ver a resposta.
- <kbd>Seta para a Direita</kbd> (→): Pula para a próxima carta.
- <kbd>Seta para a Esquerda</kbd> (←): Volta para a carta anterior.
- <kbd>1</kbd>: Marca como "**Ainda não sei**" (funciona quando a carta está virada mostrando o verso).
- <kbd>2</kbd>: Marca como "**Já sei**" (funciona quando a carta está virada e também dispara o feedback sonoro).

## 9. Interface Responsiva e Design Premium
- A aplicação é totalmente responsiva, adaptando-se perfeitamente para visualização e uso em **dispositivos móveis (celulares)**, tablets e telas grandes.
- Utiliza um design "Premium" moderno, focado na experiência do usuário, incluindo elementos translúcidos (glassmorphism), cores vibrantes, efeitos de luz ao fundo (blur) e ícones amigáveis (Lucide React).
