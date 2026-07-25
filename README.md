# Forza Rivals — Ranking de Carros (MVP)

Ferramenta pessoal pra registrar tempos do modo Rivals (FH6) e ver qual carro
rende melhor em cada pista/classe. Fase 1 do PRD: catálogo estático, formulário
de registro e ranking top 5+ por pista.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Os registros ficam salvos no `localStorage`
do navegador (por domínio/porta) — não há backend nem banco de dados.

## Base de dados

Os catálogos são estáticos e ficam em `src/data/`:

- `cars.js` — 44 carros (fabricante + modelo), importados do histórico real de
  testes. Adicione novas entradas seguindo o mesmo formato:
  `{ id, manufacturer, model }`. O `id` precisa ser único.
- `tracks.js` — 18 pistas já testadas. O tipo de evento (Circuito/Sprint/Cross
  Country) foi inferido pelo nome, não veio da fonte original — confira e
  ajuste se algo estiver errado.
- `colors.js` — paleta de cores (inclui Bege e Lilás, usadas no histórico).
- `classes.js` — 7 classes (D a R) com a faixa de PI de referência. D foi
  incluída mesmo o PRD marcando como fora de escopo, porque o histórico real
  tem registros nela.
- `historicalRecords.js` — **81 registros reais** extraídos da conversa do
  ChatGPT em que você usava o chat como "banco de dados" manual
  (https://chatgpt.com/share/6a63b28d-3790-83e9-89d1-75f3b8453905). São
  populados automaticamente no `localStorage` a primeira vez que o app roda
  nesse navegador (`recordsStore.js`, função `seedIfNeverInitialized`) — só
  acontece se a chave nunca existiu, então limpar os dados de propósito não
  faz o seed voltar.

Duas simplificações que fiz na importação: o Porsche 959 tinha cor bicolor
("Branco e vermelho") e foi reduzido a Branco; tentativas sem tempo confirmado
na conversa (Honda S200 na Investida do Girassol, Nissan S-Cargo em geral,
Nissan R390 GT1 em Monte Haruna) ficaram de fora — ainda não tinham resultado.

Não tem script de importação além desse seed único: novas entradas seguem
sendo edição manual do JS, como o PRD previu.

## Modelo de dados

- **Carro (catálogo)**: fabricante + modelo — sem classe fixa, já que classe
  descreve a build da tentativa, não o carro.
- **Registro de tempo**: classe usada, carro, cor (escolhida na hora, conta
  como parte da identidade do carro pro ranking — uma Supra vermelha e uma
  azul são entradas separadas), pista, tempo (`mm:ss.mmm`), data automática.
- **PB (recorde pessoal)**: calculado por combinação carro + cor + pista +
  classe — não fica salvo, é recalculado a cada registro novo.

## Fora de escopo nesta fase

Ranking geral/por classe, matriz de cobertura, gráfico de evolução, alerta
de PB persistente e exportar/importar CSV ficam pra Fase 2 do roadmap.
