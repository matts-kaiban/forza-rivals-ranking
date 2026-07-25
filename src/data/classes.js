// Classe descreve a build da tentativa, não uma propriedade fixa do carro.
// D entrou aqui apesar do PRD marcar como "fora de escopo" — o histórico real
// de testes importado da conversa do ChatGPT já tem registros nessa classe.
export const CLASSES = [
  { id: 'D', label: 'D', piRange: 'até 500' },
  { id: 'C', label: 'C', piRange: '501–600' },
  { id: 'B', label: 'B', piRange: '601–700' },
  { id: 'A', label: 'A', piRange: '701–800' },
  { id: 'S1', label: 'S1', piRange: '801–900' },
  { id: 'S2', label: 'S2', piRange: '901–998' },
  { id: 'R', label: 'R', piRange: 'acima de 998' },
]
