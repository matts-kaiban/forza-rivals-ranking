// Registros reais extraídos do histórico de testes mantido na conversa do
// ChatGPT (compartilhada em https://chatgpt.com/share/6a63b28d-3790-83e9-89d1-75f3b8453905).
// Usados para popular o app na primeira execução (ver recordsStore.js).
// Tentativas sem tempo confirmado na conversa (ex: Honda S200 na Investida do
// Girassol, Nissan S-Cargo sempre "muito abaixo") foram deixadas de fora.
// Porsche 959 era bicolor ("Branco e vermelho") — simplificado para Branco,
// já que a paleta de cores é uma lista fixa de cores sólidas.
export const HISTORICAL_RECORDS = [
  // Circuito de Rodovia — Classe D
  { carId: 'honda-city-e2', color: 'amarelo', trackId: 'circuito-de-rodovia', class: 'D', timeMs: 173507 },
  { carId: 'nissan-figaro-1991', color: 'laranja', trackId: 'circuito-de-rodovia', class: 'D', timeMs: 162229 },
  { carId: 'nissan-pao-1989', color: 'branco', trackId: 'circuito-de-rodovia', class: 'D', timeMs: 159693 },

  // Arashiyama Takao — Classe D
  { carId: 'nissan-pao-1989', color: 'branco', trackId: 'arashiyama-takao', class: 'D', timeMs: 149349 },
  { carId: 'nissan-figaro-1991', color: 'laranja', trackId: 'arashiyama-takao', class: 'D', timeMs: 150384 },
  { carId: 'honda-city-e2', color: 'amarelo', trackId: 'arashiyama-takao', class: 'D', timeMs: 144912 },

  // Circuito de Soni — Classe D
  { carId: 'honda-city-e2', color: 'amarelo', trackId: 'circuito-de-soni', class: 'D', timeMs: 65165 },
  { carId: 'nissan-pao-1989', color: 'branco', trackId: 'circuito-de-soni', class: 'D', timeMs: 67501 },
  { carId: 'nissan-figaro-1991', color: 'laranja', trackId: 'circuito-de-soni', class: 'D', timeMs: 66533 },

  // Perseguição de Daikoku — Classe C
  {
    carId: 'toyota-celica-gt-four-st205',
    color: 'preto',
    trackId: 'perseguicao-de-daikoku',
    class: 'C',
    timeMs: 165599,
    notes: 'Mudar tuning para 4x4',
  },
  { carId: 'nissan-skyline-2000gtr-1971', color: 'azul', trackId: 'perseguicao-de-daikoku', class: 'C', timeMs: 167301 },
  {
    carId: 'volkswagen-corrado-vr6',
    color: 'branco',
    trackId: 'perseguicao-de-daikoku',
    class: 'C',
    timeMs: 165399,
    notes: 'Mudar tuning, derrapando demais',
  },

  // Circuito de Shimanoyama — Classe C
  { carId: 'volkswagen-corrado-vr6', color: 'branco', trackId: 'circuito-de-shimanoyama', class: 'C', timeMs: 40774 },
  { carId: 'toyota-celica-gt-four-st205', color: 'preto', trackId: 'circuito-de-shimanoyama', class: 'C', timeMs: 39273 },
  { carId: 'nissan-skyline-2000gtr-1971', color: 'azul', trackId: 'circuito-de-shimanoyama', class: 'C', timeMs: 40674 },

  // Corrida de Okishinaimura — Classe C
  { carId: 'toyota-celica-gt-four-st205', color: 'preto', trackId: 'corrida-de-okishinaimura', class: 'C', timeMs: 178012 },
  { carId: 'nissan-skyline-2000gtr-1971', color: 'azul', trackId: 'corrida-de-okishinaimura', class: 'C', timeMs: 174374 },

  // Hokone Nanamagari — Classe B
  { carId: 'autozam-az-1', color: 'branco', trackId: 'hokone-nanamagari', class: 'B', timeMs: 108175 },
  { carId: 'porsche-944-turbo', color: 'branco', trackId: 'hokone-nanamagari', class: 'B', timeMs: 109710 },
  { carId: 'toyota-supra-rz-1998', color: 'laranja', trackId: 'hokone-nanamagari', class: 'B', timeMs: 110878 },
  { carId: 'mazda-mx5-cup-2017', color: 'branco', trackId: 'hokone-nanamagari', class: 'B', timeMs: 111778 },
  { carId: 'dodge-viper-gts-acr-1999', color: 'amarelo', trackId: 'hokone-nanamagari', class: 'B', timeMs: 111879 },
  { carId: 'de-tomaso-pantera-gt5', color: 'preto', trackId: 'hokone-nanamagari', class: 'B', timeMs: 111945 },

  // Corrida de Nachi — Classe B
  { carId: 'toyota-supra-rz-1998', color: 'laranja', trackId: 'corrida-de-nachi', class: 'B', timeMs: 148782 },
  { carId: 'porsche-944-turbo', color: 'branco', trackId: 'corrida-de-nachi', class: 'B', timeMs: 149917 },
  { carId: 'autozam-az-1', color: 'branco', trackId: 'corrida-de-nachi', class: 'B', timeMs: 150384 },
  { carId: 'mazda-mx5-cup-2017', color: 'branco', trackId: 'corrida-de-nachi', class: 'B', timeMs: 150484 },

  // Circuito da Cidade Elétrica — Classe B
  { carId: 'autozam-az-1', color: 'branco', trackId: 'circuito-da-cidade-eletrica', class: 'B', timeMs: 118622 },
  { carId: 'mazda-mx5-cup-2017', color: 'branco', trackId: 'circuito-da-cidade-eletrica', class: 'B', timeMs: 118722 },
  { carId: 'toyota-supra-rz-1998', color: 'laranja', trackId: 'circuito-da-cidade-eletrica', class: 'B', timeMs: 119600 },
  { carId: 'porsche-944-turbo', color: 'branco', trackId: 'circuito-da-cidade-eletrica', class: 'B', timeMs: 120801 },

  // Circuito de Narai-Juku — Classe A
  { carId: 'ford-gt-2005', color: 'azul', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 52886 },
  { carId: 'bmw-m2-2020', color: 'roxo', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 52986 },
  { carId: 'honda-s200', color: 'preto', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 53200 },
  { carId: 'porsche-911-turbo-s-leichtbau', color: 'amarelo', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 54021 },
  { carId: 'lamborghini-diablo-sv-1997', color: 'branco', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 54922 },
  { carId: 'bentley-continental-gt-convertible-2021', color: 'azul', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 55055 },
  { carId: 'porsche-911-gt3-2004', color: 'branco', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 55322 },
  { carId: 'porsche-959', color: 'branco', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 56657 },
  { carId: 'honda-nsx-r-gt', color: 'branco', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 58659 },
  { carId: 'honda-civic-type-r', color: 'branco', trackId: 'circuito-de-narai-juku', class: 'A', timeMs: 60294 },

  // Bandai Azuma — Classe A
  { carId: 'bmw-m2-2020', color: 'roxo', trackId: 'bandai-azuma', class: 'A', timeMs: 115599 },
  { carId: 'ford-gt-2005', color: 'azul', trackId: 'bandai-azuma', class: 'A', timeMs: 118635 },
  { carId: 'lamborghini-diablo-sv-1997', color: 'branco', trackId: 'bandai-azuma', class: 'A', timeMs: 118735 },
  { carId: 'honda-s200', color: 'preto', trackId: 'bandai-azuma', class: 'A', timeMs: 119803 },
  { carId: 'porsche-911-turbo-s-leichtbau', color: 'amarelo', trackId: 'bandai-azuma', class: 'A', timeMs: 122472 },

  // Investida do Girassol — Classe A (Honda S200 ainda sem tempo, fora daqui)
  { carId: 'ford-gt-2005', color: 'azul', trackId: 'investida-do-girassol', class: 'A', timeMs: 101310 },
  { carId: 'bmw-m2-2020', color: 'roxo', trackId: 'investida-do-girassol', class: 'A', timeMs: 102767 },
  { carId: 'lamborghini-diablo-sv-1997', color: 'branco', trackId: 'investida-do-girassol', class: 'A', timeMs: 102943 },

  // Norikura Skyline — Classe S1
  { carId: 'jaguar-sport-xjr-15', color: 'azul', trackId: 'norikura-skyline', class: 'S1', timeMs: 137771 },
  { carId: 'chevrolet-corvette-stingray-coupe-2020', color: 'verde', trackId: 'norikura-skyline', class: 'S1', timeMs: 138372 },
  { carId: 'ford-gt-2017', color: 'azul', trackId: 'norikura-skyline', class: 'S1', timeMs: 138672 },
  { carId: 'honda-nsx-r-2005', color: 'preto', trackId: 'norikura-skyline', class: 'S1', timeMs: 138972 },
  {
    carId: 'nissan-gtr-black-edition-r35',
    color: 'bege',
    trackId: 'norikura-skyline',
    class: 'S1',
    timeMs: 141408,
    notes: 'Derrapando muito na chuva',
  },
  { carId: 'ferrari-430-scuderia', color: 'vermelho', trackId: 'norikura-skyline', class: 'S1', timeMs: 143143 },
  { carId: 'bmw-z4-roadster', color: 'amarelo', trackId: 'norikura-skyline', class: 'S1', timeMs: 143810 },
  { carId: 'lamborghini-aventador-2021', color: 'prata', trackId: 'norikura-skyline', class: 'S1', timeMs: 144077 },
  { carId: 'porsche-taycan-turbo-s', color: 'lilas', trackId: 'norikura-skyline', class: 'S1', timeMs: 144111 },
  { carId: 'acura-nsx-type-s-2022', color: 'cinza', trackId: 'norikura-skyline', class: 'S1', timeMs: 147347 },

  // Circuito de Hokubu — Classe S1
  { carId: 'chevrolet-corvette-stingray-coupe-2020', color: 'verde', trackId: 'circuito-de-hokubu', class: 'S1', timeMs: 56523 },
  { carId: 'honda-nsx-r-2005', color: 'preto', trackId: 'circuito-de-hokubu', class: 'S1', timeMs: 57391 },
  { carId: 'jaguar-sport-xjr-15', color: 'azul', trackId: 'circuito-de-hokubu', class: 'S1', timeMs: 57658 },
  { carId: 'nissan-gtr-black-edition-r35', color: 'bege', trackId: 'circuito-de-hokubu', class: 'S1', timeMs: 57658 },
  { carId: 'ford-gt-2017', color: 'azul', trackId: 'circuito-de-hokubu', class: 'S1', timeMs: 57758 },

  // Circuito de Shirakawa — Classe S2
  { carId: 'lamborghini-diablo-gtr', color: 'branco', trackId: 'circuito-de-shirakawa', class: 'S2', timeMs: 57489 },
  { carId: 'lamborghini-revuelto', color: 'branco', trackId: 'circuito-de-shirakawa', class: 'S2', timeMs: 59560 },
  { carId: 'mercedes-amg-one', color: 'branco', trackId: 'circuito-de-shirakawa', class: 'S2', timeMs: 59626 },
  { carId: 'radical-rxc-turbo', color: 'verde', trackId: 'circuito-de-shirakawa', class: 'S2', timeMs: 59761 },
  { carId: 'nissan-tomica-skyline', color: 'branco', trackId: 'circuito-de-shirakawa', class: 'S2', timeMs: 60727 },

  // Subida de Hokubu — Classe S2
  { carId: 'radical-rxc-turbo', color: 'verde', trackId: 'subida-de-hokubu', class: 'S2', timeMs: 113347 },
  { carId: 'mercedes-amg-one', color: 'branco', trackId: 'subida-de-hokubu', class: 'S2', timeMs: 114848 },
  { carId: 'lamborghini-revuelto', color: 'branco', trackId: 'subida-de-hokubu', class: 'S2', timeMs: 115048 },
  { carId: 'lamborghini-diablo-gtr', color: 'branco', trackId: 'subida-de-hokubu', class: 'S2', timeMs: 115682 },

  // Descida de Norikura — Classe R
  { carId: 'mitsubishi-1-evolution-ta', color: 'vermelho', trackId: 'descida-de-norikura', class: 'R', timeMs: 123257 },
  { carId: 'mazda-55-787b', color: 'azul', trackId: 'descida-de-norikura', class: 'R', timeMs: 127294 },
  { carId: 'nissan-r390-gt1', color: 'branco', trackId: 'descida-de-norikura', class: 'R', timeMs: 127728 },
  { carId: 'aston-martin-valhalla-concept', color: 'azul', trackId: 'descida-de-norikura', class: 'R', timeMs: 134343 },
  { carId: 'mclaren-sabre-2021', color: 'vermelho', trackId: 'descida-de-norikura', class: 'R', timeMs: 134835 },
  { carId: 'lamborghini-huracan-2022', color: 'branco', trackId: 'descida-de-norikura', class: 'R', timeMs: 136069 },

  // Monte Haruna — Classe R (Nissan R390 GT1 ainda sem tempo nessa pista)
  { carId: 'mazda-55-787b', color: 'azul', trackId: 'monte-haruna', class: 'R', timeMs: 171839 },
  { carId: 'mitsubishi-1-evolution-ta', color: 'vermelho', trackId: 'monte-haruna', class: 'R', timeMs: 180314 },
]
