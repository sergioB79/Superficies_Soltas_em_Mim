// Optional external data source for the spiral (edit freely)
// Keep plain ES5 syntax. The app will pick this up if present.

window.SS_DATA = {
  // List of words shown in the spiral (order matters subtly for spacing)
  words: [
    "silêncio","superfície","voz","verdade","peso","amor","memória",
    "intervalo","fresta","luz","sombra","respirar","corpo","pele","água",
    "casa","nome","invisível","raízes","exílio","promessa","espelho",
    "sonho","temperatura","saúde","felicidade","tristeza","mudança"
  ],

  // Each word may have 1..n fragments (short lines only; never full poems)
  definitions: {
    "silêncio": [
      "o lugar onde este livro começa antes de ter voz."
    ],
    "superfície": [
      "primeira pele: aquilo que o livro não rasga, só fende devagar."
    ],
    "voz": [
      "não é minha nem tua; é o som que fica quando o poema acaba."
    ],
    "verdade": [
      "a luz que entra pela fresta e não pede desculpa."
    ],
    "peso": [
      "tudo o que o corpo ainda carrega mesmo depois de dizer que já passou."
    ],
    "amor": [
      "a forma mais delicada de continuar a doer."
    ],
    "memória": [
      "um país que nunca fecha fronteiras, mesmo quando já não queres voltar."
    ],
    "intervalo": [
      "onde vivemos quando não cabemos nem no antes nem no depois."
    ],
    "fresta": [
      "o rasgo mínimo por onde este livro te pede entrada."
    ],
    "luz": [
      "claridade breve que não explica, só revela contornos."
    ],
    "sombra": [
      "tudo o que a luz não consegue traduzir em palavra."
    ],
    "respirar": [
      "exercício de ficar, mesmo quando o corpo já queria fugir."
    ],
    "corpo": [
      "mapa onde a história escreveu primeiro e só depois avisou a cabeça."
    ],
    "pele": [
      "fronteira fina entre o que mostras e o que ainda não consegues dizer."
    ],
    "água": [
      "memória em estado líquido, a aprender a tomar a forma do que viveste."
    ],
    "casa": [
      "o lugar onde às vezes entras e descobres que ainda ficas à porta de ti."
    ],
    "nome": [
      "rótulo pequeno para uma vida que não cabe inteira numa palavra."
    ],
    "invisível": [
      "tudo o que continua a mexer em ti quando ninguém está a olhar."
    ],
    "raízes": [
      "o que te prende ao chão, mesmo quando juras que és só céu."
    ],
    "exílio": [
      "a sensação de morar sempre um pouco ao lado de ti."
    ],
    "promessa": [
      "uma frase que o futuro ainda não decidiu se consegue cumprir."
    ],
    "espelho": [
      "superfície que sabe demais e responde sempre em silêncio."
    ],
    "sonho": [
      "ensaio noturno de tudo o que o dia não teve coragem de admitir."
    ],
    "temperatura": [
      "medida secreta de quanto ainda tens coragem para ficar neste corpo."
    ],
    "saúde": [
      "quando o corpo e a dor aceitam, por instantes, sentar-se à mesma mesa."
    ],
    "felicidade": [
      "instante curto em que o peso se lembra de ser leve."
    ],
    "tristeza": [
      "o lençol que o corpo puxa quando já não sabe como falar."
    ],
    "mudança": [
      "quando o tabuleiro se mexe e tu ficas parado a ver as peças aprenderem um novo jogo."
    ]
  },

  // Optional semantic filaments (lines) between words
  links: [
    ["silêncio","voz"],
    ["silêncio","intervalo"],
    ["intervalo","fresta"],
    ["fresta","luz"],
    ["luz","sombra"],
    ["peso","corpo"],
    ["corpo","saúde"],
    ["saúde","felicidade"],
    ["tristeza","silêncio"],
    ["memória","raízes"],
    ["exílio","casa"],
    ["promessa","amor"],
    ["sonho","temperatura"],
    ["invisível","sombra"]
  ]
};
