/* ============================================================
   CADASTRO DE JOGOS — edite apenas este arquivo para adicionar jogos.
   Campos:
     id           texto único, sem espaços (URL: #/jogo/<id>)
     name         nome exibido
     description  resumo curto (card)
     category     Ação | Aventura | Estratégia | Corrida | Quebra-cabeça | Esportes
     cover        caminho da capa (ex.: assets/covers/meu-jogo.jpg; use JPG/PNG 640x360, não SVG pesado)
     path         página do jogo (games/<pasta>/index.html) ou URL https:// de iframe
     type         'local' (HTML do projeto) | 'iframe' (site externo que permita embed)
     mode         (opcional) 'online' | 'offline'. Padrão: type 'iframe' = online; type 'local' = offline
     sandbox      (opcional) permissões do iframe; padrão 'allow-scripts allow-same-origin'.
                  Jogos com recorde/ranking precisam também de allow-modals (prompt/alert do apelido) e allow-forms.
     instructions texto de "como jogar"
     featured     true = elegível ao banner da página inicial
     newTab       true = o jogo abre em nova aba (em vez de iframe). Use quando a hospedagem bloqueia iframe/cookies de terceiros (ex.: InfinityFree)
     records      true = aparece em Modo de Jogo > "Recordes" e na seção "Recordes" da página inicial
     rpg          true = aparece em Modo de Jogo > "RPG" (o jogo fica só nesse modo, em vez de Online/Offline/Recordes)
     players      (opcional) máximo de jogadores, ex.: 8. Usado em Ordenar > "+5 jogadores" (mostra os que têm mais de 5).
                  Se omitido, o número é lido da descrição/instruções ("De 2 a 16 jogadores").
     added        data AAAA-MM-DD ("adicionados recentemente")
   ============================================================ */
/* Contador global de acessos (para "Populares"): suba a pasta stats/ para uma hospedagem com PHP
   e coloque aqui a URL do stats.php, ex.: 'https://seu-site.gt.tc/stats/stats.php?i=1' (no InfinityFree, o ?i=1 evita a tela de verificação).
   'off' = desliga o contador global (usa só as partidas deste aparelho). */
window.STATS_URL = 'stats/stats.php?i=1';

window.GAMES = [
  {
    id: "bloco-a-bloco", name: "Bloco a Bloco",
    description: "Encaixe blocos no tabuleiro, complete linhas e bata seu recorde.",
    category: "Quebra-cabeça", cover: 'assets/covers/bloco-a-bloco.jpg',
    path: "https://davi-byte-29.github.io/Bloco-a-Bloco/", type: 'iframe', mode: 'offline',
    instructions: "Arraste os blocos para o tabuleiro e complete linhas para pontuar. O jogo termina quando não há mais espaço.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "fluxo-cromatico", name: "Fluxo Cromático",
    description: "Troque as peças de lugar até formar o degradê de cores de cada nível.",
    category: "Quebra-cabeça", cover: 'assets/covers/fluxo-cromatico.jpg',
    path: "https://davi-byte-29.github.io/Fluxo-Cromatico/", type: 'iframe', mode: 'offline',
    instructions: "Toque em duas peças ou arraste uma sobre a outra para trocá-las. Peças com marcador estão travadas. Use Dica, Embaralhar ou Solução se precisar.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "match-3", name: "Match-3",
    description: "Combine 3 ou mais peças iguais e junte ouro antes que as jogadas acabem.",
    category: "Quebra-cabeça", cover: 'assets/covers/match-3.jpg',
    path: "https://davi-byte-29.github.io/Match-3/", type: 'iframe', mode: 'offline',
    instructions: "Troque peças vizinhas para alinhar 3 ou mais iguais. Cumpra a meta de cada nível dentro do limite de jogadas.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "pincel-magico", name: "Pincel Mágico",
    description: "Pinte por números: escolha a cor e toque nos quadradinhos com o mesmo número.",
    category: "Quebra-cabeça", cover: 'assets/covers/pincel-magico.jpg',
    path: "https://davi-byte-29.github.io/Pincel-Magico/", type: 'iframe', mode: 'offline',
    instructions: "Escolha uma cor e toque nos quadradinhos com o mesmo número. Use Mover para navegar na imagem, Dica para ajuda e os botões +/− para zoom.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "ritmo-e-memoria", name: "Ritmo e Memória",
    description: "Ouça a sequência de sons e cores e repita na mesma ordem.",
    category: "Quebra-cabeça", cover: 'assets/covers/ritmo-e-memoria.jpg',
    path: "https://davi-byte-29.github.io/Ritmo-e-Memoria/", type: 'iframe', mode: 'offline',
    instructions: "Escolha a dificuldade (Fácil, Médio ou Difícil), ouça a sequência e repita na mesma ordem. Cada acerto aumenta a sequência.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "ritmo-quadrado", name: "Ritmo Quadrado",
    description: "Pule os obstáculos no ritmo da música e complete o nível.",
    category: "Ação", cover: 'assets/covers/ritmo-quadrado.jpg',
    path: "https://davi-byte-29.github.io/Ritmo-Quadrado/", type: 'iframe', mode: 'offline',
    instructions: "Toque, clique ou use Espaço para pular. Segure para pular sem parar. No celular, gire o aparelho para jogar melhor.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "solitario-real", name: "Solitário Real",
    description: "O clássico jogo de cartas com desfazer, contagem de pontos e tempo.",
    category: "Quebra-cabeça", cover: 'assets/covers/solitario-real.jpg',
    path: "https://davi-byte-29.github.io/Solitario-Real/", type: 'iframe', mode: 'offline',
    instructions: "Monte as pilhas das fundações em ordem crescente, de Ás a Rei, por naipe. Compre 1 ou 3 cartas e use Desfazer quando precisar.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "tubo-colorido", name: "Tubo Colorido",
    description: "Separe os líquidos por cor até cada tubo ficar com uma só cor.",
    category: "Quebra-cabeça", cover: 'assets/covers/tubo-colorido.jpg',
    path: "https://davi-byte-29.github.io/Tubo-Colorido/", type: 'iframe', mode: 'offline',
    instructions: "Toque em um tubo e depois em outro para despejar o líquido. Só é possível despejar sobre a mesma cor. Use Desfazer, Reiniciar ou Pular.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "arquivo-mental", name: "Arquivo Mental",
    description: "Vire as cartas, ache os pares e vença os amigos. De 2 a 16 jogadores.",
    category: "Quebra-cabeça", cover: 'assets/covers/arquivo-mental.jpg',
    path: "https://davi-byte-29.github.io/Arquivo-Mental/", type: 'iframe', mode: 'online',
    instructions: "Vire duas cartas por vez e encontre os pares. Quem achar mais pares vence. No Modo Online, crie uma sala e passe o código aos amigos (2 a 16 jogadores); no Modo Local, todos jogam no mesmo aparelho.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "elemental-duo", name: "Elemental Duo",
    description: "Levem Foguinho e Água até as portas, desviando de lava, água e verde.",
    category: "Aventura", cover: 'assets/covers/elemental-duo.jpg',
    path: "https://davi-byte-29.github.io/Elemental-Duo/", type: 'iframe', mode: 'online',
    instructions: "Levem os dois até as portas. O Foguinho atravessa lava, a Água atravessa água. Verde mata os dois! Jogue no Modo Local ou crie uma sala online e passe o código ao amigo.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "elite-global", name: "Elite Global",
    description: "Compre ruas, construa casas e hotéis e deixe seus rivais sem um tostão.",
    category: "Estratégia", cover: 'assets/covers/elite-global.jpg',
    path: "https://davi-byte-29.github.io/Elite-Global/", type: 'iframe', mode: 'online',
    instructions: "Compre propriedades, construa casas e hotéis, negocie e leve os rivais à falência. De 2 a 8 jogadores, no Modo Local ou online por código de sala.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "flush", name: "Flush",
    description: "Jogo de cartas de trincas e sequências para 2 a 6 jogadores.",
    category: "Estratégia", cover: 'assets/covers/flush.jpg',
    path: "https://davi-byte-29.github.io/Flush/", type: 'iframe', mode: 'online',
    instructions: "Cada jogador recebe 9 cartas. Na sua vez, compre 1 carta e descarte 1. Forme trincas/quadras ou sequências com 9 das suas 10 cartas e clique em Bater! para vencer.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "geometria-tatica", name: "Geometria Tática",
    description: "Ligue os pontos, feche quadrados e vença o rival.",
    category: "Estratégia", cover: 'assets/covers/geometria-tatica.jpg',
    path: "https://davi-byte-29.github.io/Geometria-Tatica/", type: 'iframe', mode: 'online',
    instructions: "Na sua vez, toque entre dois pontos vizinhos para traçar uma linha. Quem fecha o quarto lado de um quadrado fica com ele e joga de novo. Vence quem tiver mais quadrados.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "guerra-interestelar", name: "Guerra Interestelar",
    description: "Defenda o espaço, pegue poderes e enfrente chefes. Solo ou em dupla.",
    category: "Ação", cover: 'assets/covers/guerra-interestelar.jpg',
    path: "https://davi-byte-29.github.io/Guerra-Interestelar/", type: 'iframe', mode: 'online',
    instructions: "Mova a nave com mouse, WASD/setas ou arrastando no toque. O tiro é automático. Pegue ⚡ para atirar mais balas e 💰 para pontos. Há um chefe a cada 5 níveis.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "guerra-real", name: "Guerra Real",
    description: "Xadrez para 2 jogadores, no mesmo aparelho ou online por sala.",
    category: "Estratégia", cover: 'assets/covers/guerra-real.jpg',
    path: "https://davi-byte-29.github.io/Guerra-Real/", type: 'iframe', mode: 'online',
    instructions: "Clique em uma peça e depois na casa de destino. Jogue no Modo Local ou crie uma sala online e escolha Brancas, Pretas ou aleatório. Há desfazer, empate e desistir.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "last-card", name: "Last Card",
    description: "Descarte todas as cartas antes dos outros. De 2 a 8 jogadores, com bots.",
    category: "Estratégia", cover: 'assets/covers/last-card.jpg',
    path: "https://davi-byte-29.github.io/Last-Card/", type: 'iframe', mode: 'online',
    instructions: "Descarte todas as suas cartas antes dos adversários. No Modo Local, marque Bot para o computador jogar no lugar; no Modo Online, crie uma sala e adicione bots se quiser.",
    featured: true, added: '2026-10-13'
  },
  {
    id: "pac-man-2", name: "Pac-Man 2",
    description: "Clássico labirinto com ranking: coma os pontos, fuja dos fantasmas e entre no placar de recordes.",
    category: 'Ação', cover: 'assets/covers/pac-man-2.jpg',
    path: "https://pac-man-2.gt.tc/?i=1", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Mova o Pac-Man pelo labirinto, coma todos os pontos e fuja dos fantasmas. Faça o maior número de pontos para entrar no ranking de recordes.",
    featured: false, records: true, added: '2026-10-13'
  },
  {
    id: "pixel-snake", name: "Pixel Snake",
    description: "Jogo da cobrinha em pixels com ranking: coma, cresça e bata o recorde.",
    category: 'Ação', cover: 'assets/covers/pixel-snake.jpg',
    path: "https://pixel-snake.gt.tc/?i=1", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Guie a cobrinha para comer e crescer sem bater nas paredes nem em si mesma. Faça o maior número de pontos para entrar no ranking de recordes.",
    featured: false, records: true, added: '2026-10-13'
  },
  {
    id: "luta-global", name: "Luta Global",
    description: "Cavaleiros cibernéticos em plataformas flutuantes. Batalhas de 2 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/luta-global.jpg',
    path: "https://davi-byte-29.github.io/Luta-Global/", type: 'iframe', mode: 'online',
    instructions: "Mova o cavaleiro e atire; a mira é automática. No Modo Local, os cavaleiros restantes viram bots; no Modo Online, crie uma sala e passe o código aos amigos (e adicione bots se quiser).",
    featured: false, added: '2026-10-13'
  },
  {
    id: "matrix-3x3", name: "Matrix 3x3",
    description: "O clássico jogo da velha: faça uma linha de 3 antes do rival, no mesmo aparelho ou online.",
    category: "Estratégia", cover: 'assets/covers/matrix-3x3.jpg',
    path: "https://davi-byte-29.github.io/Matrix-3x3/", type: 'iframe', mode: 'online',
    instructions: "Jogue X ou O em turnos e complete uma linha, coluna ou diagonal. No Modo Online, crie uma sala e envie o código ou o link ao outro jogador.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "missao-oculta", name: "Missão Oculta",
    description: "Descubra quem não sabe a palavra secreta! De 3 a 50 jogadores, local ou online.",
    category: "Estratégia", cover: 'assets/covers/missao-oculta.jpg',
    path: "https://davi-byte-29.github.io/Missao-Oculta/", type: 'iframe', mode: 'online',
    instructions: "Todos recebem a palavra secreta, menos o impostor. Deem pistas, votem em quem parece não saber a palavra e descubram o impostor. Jogue passando o celular (Modo Local) ou em salas online.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "pedras-na-mesa", name: "Pedras na Mesa",
    description: "Jogo de pedras para 2 a 4 jogadores. Marque pontos e chegue primeiro à meta.",
    category: "Estratégia", cover: 'assets/covers/pedras-na-mesa.jpg',
    path: "https://davi-byte-29.github.io/Pedras-na-Mesa/", type: 'iframe', mode: 'online',
    instructions: "Jogue suas pedras na mesa e acumule pontos até atingir a meta (50, 100 ou 150). Jogue contra o computador no Modo Local ou crie uma sala online e passe o código aos amigos.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "pixel-arena", name: "Pixel Arena",
    description: "Escolha seu lutador e vença o melhor de 3 rounds. De 2 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/pixel-arena.jpg',
    path: "https://davi-byte-29.github.io/Pixel-Arena/", type: 'iframe', mode: 'online',
    instructions: "Use Soco, Chute (mais alcance e dano) e Especial (bola de energia, com recarga); segure defender para reduzir o dano. No celular, use o direcional na tela e gire o aparelho. Vença o melhor de 3 rounds.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "rebate-total", name: "Rebate Total",
    description: "Duelo neon em tempo real. Salas de 2 a 4 jogadores ou contra a IA.",
    category: "Esportes", cover: 'assets/covers/rebate-total.jpg',
    path: "https://davi-byte-29.github.io/Rebate-Total/", type: 'iframe', mode: 'online',
    instructions: "Mova a raquete com mouse, toque ou W A S D / setas e rebata a bola. Chegue primeiro aos pontos da partida (5, 7 ou 10). Jogue contra a IA, em 2 no mesmo aparelho ou online por sala.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "snake-war", name: "Snake War",
    description: "Guerra de cobrinhas: coma, cresça e elimine os rivais.",
    category: "Ação", cover: 'assets/covers/snake-war.jpg',
    path: "https://davi-byte-29.github.io/Snake-War/", type: 'iframe', mode: 'online',
    instructions: "Guie sua cobrinha para comer e crescer, desviando das paredes e dos rivais.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "super-gol", name: "Super Gol",
    description: "Futebol 4 contra 4, até 8 jogadores. Times vazios são completados por bots.",
    category: "Esportes", cover: 'assets/covers/super-gol.jpg',
    path: "https://davi-byte-29.github.io/Super-Gol/", type: 'iframe', mode: 'online',
    instructions: "Mova com WASD/setas (ou joystick no celular). Segure Espaço e solte para chutar — quanto mais segurar, mais forte. Shift corre. Jogue local (1 ou 2 no teclado) ou crie uma sala online.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "tacada-mestra", name: "Tacada Mestra",
    description: "Bola 8 em duplas para 2 a 4 jogadores, no computador, celular ou tablet.",
    category: "Esportes", cover: 'assets/covers/tacada-mestra.jpg',
    path: "https://davi-byte-29.github.io/Tacada-Mestra/", type: 'iframe', mode: 'online',
    instructions: "Mire, ajuste a Força e toque em Tacar. Jogue em times (A e B) com 2 a 4 jogadores no Modo Local ou crie uma sala online e passe o código.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "turbo-byte", name: "Turbo Byte",
    description: "Corrida para 2 a 8 pilotos, com bots completando o grid.",
    category: "Corrida", cover: 'assets/covers/turbo-byte.jpg',
    path: "https://davi-byte-29.github.io/Turbo-Byte/", type: 'iframe', mode: 'online',
    instructions: "Acelere, freie e vire com os botões ou o teclado e complete as voltas (3, 5, 8 ou 12) antes dos rivais. No Modo Online, crie uma sala e passe o código ou o link.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "ultima-chance", name: "Última Chance",
    description: "Descubra a palavra antes que o boneco seja enforcado. No mesmo aparelho ou online.",
    category: "Quebra-cabeça", cover: 'assets/covers/ultima-chance.jpg',
    path: "https://davi-byte-29.github.io/Ultima-Chance/", type: 'iframe', mode: 'online',
    instructions: "Escolha letras para descobrir a palavra secreta; cada erro aproxima o boneco do fim (limite de 6 erros). Você também pode chutar a palavra inteira: acertar vale pontos extras, errar conta como um erro. Jogue no Modo Local, todos no mesmo aparelho, ou crie uma sala online e passe o código aos amigos.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "volta-ao-lar", name: "Volta ao Lar",
    description: "Role o dado e leve suas peças de volta ao lar. De 2 a 6 jogadores, local ou online.",
    category: "Estratégia", cover: 'assets/covers/volta-ao-lar.jpg',
    path: "https://davi-byte-29.github.io/Volta-ao-Lar/", type: 'iframe', mode: 'online',
    instructions: "Na sua vez, toque em Rolar dado e avance suas peças rumo ao lar. Jogue de 2 a 6 pessoas no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "zigue", name: "Zigue",
    description: "Dama brasileira 8×8 com captura obrigatória, no mesmo aparelho ou online.",
    category: "Estratégia", cover: 'assets/covers/zigue.jpg',
    path: "https://davi-byte-29.github.io/Zigue/", type: 'iframe', mode: 'online',
    instructions: "O Ciano começa. Peças comuns andam 1 casa na diagonal, para frente. A captura é obrigatória (para frente e para trás) e, havendo mais de uma, deve-se fazer a que leva mais peças. Ao chegar na última linha a peça vira dama. Vence quem deixar o rival sem peças ou sem jogadas. Há Desfazer e Desistir; no Modo Online, crie uma sala e passe o código.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "whats-my-name", name: "What's my Name",
    description: "Jogue com seus amigos e tente adivinhar qual é o seu Nome.",
    category: "Quebra-cabeça", cover: 'assets/covers/whats-my-name.jpg',
    path: "https://davi-byte-29.github.io/Whats-my-Name/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela.",
    featured: false, added: '2026-10-13'
  },
  {
    id: "subterra", name: "Subterra",
    description: "RPG de fantasia sombria: explore as cavernas, faça escolhas e decida o destino do reino subterrâneo.",
    category: "Aventura", cover: 'assets/covers/subterra.jpg',
    path: "https://rpg-subterra.gt.tc/?i=1", type: 'iframe', mode: 'online',
    instructions: "Digite o nome do seu personagem e toque em Novo jogo (ou Continuar). Setas/WASD movem, Z/Enter confirmam e X volta. Nas batalhas você pode lutar ou poupar os monstros, e cada escolha muda a rota da história.",
    featured: false, rpg: true, added: '2026-10-30'
  },
  {
    id: "stormy", name: "STORMY: A Aventura",
    description: "RPG de aventura em Eldoria: siga Joseph, faça escolhas, enfrente chefes e jogue sozinho ou em cooperação.",
    category: "Aventura", cover: 'assets/covers/stormy.jpg',
    path: "https://rpg-stormy.gt.tc/?i=1", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-modals allow-forms',
    instructions: "Escolha Novo jogo (single-player) ou crie/entre em uma sala para jogar em cooperação. WASD/setas movem, E/Enter/Espaço interagem, J ou clique atacam, K esquiva, 1-3 usam poderes, I abre o inventário, M o mapa, T o chat e Esc pausa. No celular use o joystick e os botões na tela. Suas decisões mudam a história e os finais.",
    featured: false, rpg: true, added: '2026-11-04'
  },
  {
    id: "arrowstorm", name: "Arrowstorm",
    description: "Duelo de arcos para 1 ou 2 jogadores: mire, atire e acerte o rival.",
    category: "Ação", cover: 'assets/covers/arrowstorm.jpg',
    path: "https://davi-byte-29.github.io/Arrowstorm/", type: 'iframe', mode: 'online',
    instructions: "Gire o arco e solte para atirar: arraste no toque, mire com o mouse, ou use ◀ ▶ (ou A D) e Espaço no teclado. São 7 flechas por rodada. Jogue contra o bot, em 2 no mesmo aparelho ou online por sala.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "batalha-frutifera", name: "Batalha Frutífera",
    description: "Duelo de lâminas neon: corte as frutas antes dos rivais.",
    category: "Ação", cover: 'assets/covers/batalha-frutifera.jpg',
    path: "https://davi-byte-29.github.io/Batalha-Frutifera/", type: 'iframe', mode: 'online',
    instructions: "Corte as frutas para pontuar, mas cuidado: as bolas falsas travam o seu botão. Jogue contra o bot, de 2 a 4 jogadores no mesmo aparelho ou online por sala.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "birdventure", name: "Birdventure",
    description: "Toque para voar e desvie dos espinhos. De 1 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/birdventure.jpg',
    path: "https://davi-byte-29.github.io/Birdventure/", type: 'iframe', mode: 'online',
    instructions: "Toque na tela para voar e desvie dos espinhos. Jogue de 1 a 6 jogadores no mesmo aparelho, ou crie uma sala online e passe o código aos amigos (máx. 6).",
    featured: false, added: '2026-10-30'
  },
  {
    id: "bluff", name: "Bluff",
    description: "Jogo de cartas de truco e blefe para 2 a 4 jogadores, contra o computador ou online.",
    category: "Estratégia", cover: 'assets/covers/bluff.jpg',
    path: "https://davi-byte-29.github.io/Bluff/", type: 'iframe', mode: 'online',
    instructions: "Escolha 2, 3 ou 4 jogadores (1 contra 1, cada um por si ou em duplas) e jogue contra o computador, ou crie uma sala online e passe o código. Há um botão Como jogar dentro do jogo.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "caos-nas-ruas", name: "Caos nas Ruas",
    description: "Desvie do trânsito e empurre o rival para fora da pista. Vence quem fizer 3 pontos.",
    category: "Corrida", cover: 'assets/covers/caos-nas-ruas.jpg',
    path: "https://davi-byte-29.github.io/Caos-nas-Ruas/", type: 'iframe', mode: 'online',
    instructions: "Arraste na tela para mover o carro pela rua toda (no computador, W/S e ↑/↓). Os carros se empurram! Quem bater no trânsito perde o round. Vence quem fizer 3 pontos primeiro.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "chuva-de-estrelas", name: "Chuva de Estrelas",
    description: "Pegue a estrela e aguente 3 segundos sem explodir. De 2 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/chuva-de-estrelas.jpg',
    path: "https://davi-byte-29.github.io/Chuva-de-Estrelas/", type: 'iframe', mode: 'online',
    instructions: "Pegue a estrela e segure por 3 segundos sem explodir para ganhar 1 ponto. Evite asteroides, naves rivais e os buracos dos outros. Primeiro a 7 vence. Use ◀ ▶ na tela ou o teclado.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "color-dominion", name: "Color Dominion",
    description: "Conquiste território, corte os rivais e sobreviva. De 1 a 16 jogadores.",
    category: "Ação", cover: 'assets/covers/color-dominion.jpg',
    path: "https://davi-byte-29.github.io/Color-Dominion/", type: 'iframe', mode: 'online',
    instructions: "Mova com setas ou WASD (no celular, joystick ou deslizar) para conquistar território e cortar o rastro dos rivais. Bots completam a partida. Jogue local ou crie uma sala online.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "crime-noturno", name: "Crime Noturno",
    description: "Jogo de mistério e dedução para jogar com amigos.",
    category: "Estratégia", cover: 'assets/covers/crime-noturno.jpg',
    path: "https://davi-byte-29.github.io/Crime-Noturno/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    players: 50,
    featured: false, added: '2026-10-30'
  },
  {
    id: "disputa-pelo-trono", name: "Disputa pelo Trono",
    description: "Pegue a coroa e segure o máximo que puder. De 2 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/disputa-pelo-trono.jpg',
    path: "https://davi-byte-29.github.io/Disputa-pelo-Trono/", type: 'iframe', mode: 'online',
    instructions: "Pegue a coroa e segure o máximo que puder. Dê uma investida (dash) no rei para roubar a coroa! Jogador 1: WASD + Espaço; Jogador 2: setas + Enter; no celular, joystick e botão.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "espinhos-mortais", name: "Espinhos Mortais",
    description: "Fuja dos espinhos escondendo-se atrás das paredes. De 2 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/espinhos-mortais.jpg',
    path: "https://davi-byte-29.github.io/Espinhos-Mortais/", type: 'iframe', mode: 'online',
    instructions: "Ande sem parar pelo mapa. Os espinhos vêm de um lado só: esconda-se atrás das paredes, que bloqueiam a passagem deles. WASD ou setas, ou joystick no celular.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "festival-explosivo", name: "Festival Explosivo",
    description: "Lance seu foguete na hora certa e exploda mais que os outros em 60 segundos. De 1 a 5 jogadores.",
    category: "Ação", cover: 'assets/covers/festival-explosivo.jpg',
    path: "https://davi-byte-29.github.io/Festival-Explosivo/", type: 'iframe', mode: 'online',
    instructions: "O foguete gira sozinho: toque perto do seu foguete (ou aperte a sua tecla) para lançar. Com 1 jogador, toque em qualquer lugar ou use Espaço. A partida dura 60 segundos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "global-conflict", name: "Global Conflict",
    description: "Conquiste o mundo no estilo War. De 2 a 8 comandantes.",
    category: "Estratégia", cover: 'assets/covers/global-conflict.jpg',
    path: "https://davi-byte-29.github.io/Global-Conflict/", type: 'iframe', mode: 'online',
    instructions: "Reforce seus territórios, ataque os vizinhos inimigos com dados e mova tropas. Vence quem conquistar todos os territórios do mapa. Arraste o mapa e use pinça ou +/− para zoom.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "gold-grab", name: "Gold Grab",
    description: "Arena de reflexos: capture o dinheiro no centro antes dos rivais.",
    category: "Ação", cover: 'assets/covers/gold-grab.jpg',
    path: "https://davi-byte-29.github.io/Gold-Grab/", type: 'iframe', mode: 'online',
    instructions: "Toque o mais rápido que puder para capturar o dinheiro no centro. Moeda +1, nota +3, bomba −2. Tocar sem nada na mesa trava o seu painel por um instante. De 2 a 4 jogadores.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "golf-rivals", name: "Golf Rivals",
    description: "Minigolfe tecnológico para 2 a 16 jogadores.",
    category: "Esportes", cover: 'assets/covers/golf-rivals.jpg',
    path: "https://davi-byte-29.github.io/Golf-Rivals/", type: 'iframe', mode: 'online',
    instructions: "Jogadores se revezam para acertar a bola no buraco com o menor número de tacadas. Escolha a dificuldade no Modo Local, ou crie uma sala online e passe o código (até 16).",
    featured: false, added: '2026-10-30'
  },
  {
    id: "gravity-zero", name: "Gravity Zero",
    description: "Inverta a gravidade e salte entre as paredes desviando dos blocos. De 1 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/gravity-zero.jpg',
    path: "https://davi-byte-29.github.io/Gravity-Zero/", type: 'iframe', mode: 'online',
    instructions: "Toque na tela (celular) ou aperte Espaço (PC) para inverter a gravidade e saltar para a parede oposta. Desvie dos blocos! No modo local, cada jogador tem uma zona colorida da tela.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "guerra-de-cordas", name: "Guerra de Cordas",
    description: "Cabo de guerra de energia para 2 jogadores: arraste e puxe mais forte que o rival.",
    category: "Ação", cover: 'assets/covers/guerra-de-cordas.jpg',
    path: "https://davi-byte-29.github.io/Guerra-de-Cordas/", type: 'iframe', mode: 'online',
    instructions: "Arraste o dedo (ou o mouse) em direção ao seu lado para puxar o cabo de energia. Quem fizer 3 pontos vence. Jogue no mesmo aparelho ou online por sala.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "identidade-secreta", name: "Identidade Secreta",
    description: "Descubra o personagem secreto do oponente antes que ele descubra o seu.",
    category: "Estratégia", cover: 'assets/covers/identidade-secreta.jpg',
    path: "https://davi-byte-29.github.io/Identidade-Secreta/", type: 'iframe', mode: 'online',
    instructions: "Faça perguntas, elimine candidatos e descubra o personagem secreto do oponente. Funciona entre aparelhos diferentes. O botão Como jogar explica as regras.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "mini-strikers", name: "Mini Strikers",
    description: "Futebol em miniatura: 2 a 8 jogadores online, ou 2 no mesmo teclado.",
    category: "Esportes", cover: 'assets/covers/mini-strikers.jpg',
    path: "https://davi-byte-29.github.io/Mini-Strikers/", type: 'iframe', mode: 'online',
    instructions: "Mova seu jogador e use o botão CHUTAR para marcar gols. No celular, gire o aparelho para jogar na horizontal. Crie uma sala online (2 a 8) ou jogue em 2 no mesmo teclado.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "mira-perfeita", name: "Mira Perfeita",
    description: "Corte as cenouras antes dos outros. De 1 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/mira-perfeita.jpg',
    path: "https://davi-byte-29.github.io/Mira-Perfeita/", type: 'iframe', mode: 'online',
    instructions: "Toque na sua área da tela quando uma cenoura passar embaixo da sua faca. Acertou o meio: +1 ponto; errou: sua faca trava. São 6 rodadas de 20 segundos e vence quem somar mais cenouras.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "mordida-selvagem", name: "Mordida Selvagem",
    description: "Fuja da parede de bocas! Vence quem pegar 30 peixes ou for o último vivo.",
    category: "Ação", cover: 'assets/covers/mordida-selvagem.jpg',
    path: "https://davi-byte-29.github.io/Mordida-Selvagem/", type: 'iframe', mode: 'online',
    instructions: "Toque e segure na tela: o peixe nada até o seu dedo. No PC, mouse, WASD ou setas. Vence quem pegar 30 peixes ou for o último vivo. De 1 a 5 jogadores.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "piso-quebrado", name: "Piso Quebrado",
    description: "Cada passo racha o gelo: seja o último pinguim em pé. De 1 a 6 jogadores.",
    category: "Ação", cover: 'assets/covers/piso-quebrado.jpg',
    path: "https://davi-byte-29.github.io/Piso-Quebrado/", type: 'iframe', mode: 'online',
    instructions: "Cada passo racha o gelo, e ficar parado 3 segundos também quebra o piso! Seja o último pinguim em pé e vença 3 rodadas. Setas ou WASD no PC, botões ou deslizar no celular.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "reino-do-sorvete", name: "Reino do Sorvete",
    description: "Arena neon: congele, quebre e colete. De 1 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/reino-do-sorvete.jpg',
    path: "https://davi-byte-29.github.io/Reino-do-Sorvete/", type: 'iframe', mode: 'online',
    instructions: "Congele, quebre e colete na arena neon. J1: WASD + Espaço; J2: setas + Enter; J3: T F G H + R; J4: I J K L + U. No celular, use os botões na tela.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "roubo-relampago", name: "Roubo Relâmpago",
    description: "Roube a joia quando as luzes apagarem.",
    category: "Ação", cover: 'assets/covers/roubo-relampago.jpg',
    path: "https://davi-byte-29.github.io/Roubo-Relampago/", type: 'iframe', mode: 'online',
    instructions: "Roube a joia no momento em que as luzes apagarem. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "samurai-sushi", name: "Samurai Sushi",
    description: "Reflexos à mesa de sushi: toque na hora certa e fuja do wasabi.",
    category: "Ação", cover: 'assets/covers/samurai-sushi.jpg',
    path: "https://davi-byte-29.github.io/Samurai-Sushi/", type: 'iframe', mode: 'online',
    instructions: "A mesa gira e seus hashis ficam parados. Toque quando o sushi ou sashimi passar pela sua zona colorida; se errar, os hashis travam. Fuja do wasabi! São 5 fases e vence quem somar mais pontos. De 1 a 4 jogadores.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "spinfinity", name: "Spinfinity",
    description: "Batalha de piões: empurre os rivais para fora da arena. De 1 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/spinfinity.jpg',
    path: "https://davi-byte-29.github.io/Spinfinity/", type: 'iframe', mode: 'online',
    instructions: "Empurre os outros para fora da arena. No PC, WASD ou setas; no celular, arraste o dedo para guiar seu pião. Quem fizer 3 pontos vence. Com 1 pessoa, você enfrenta um robô.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "time-x", name: "Time X",
    description: "Desafio para jogar com amigos, no mesmo aparelho ou online.",
    category: "Ação", cover: 'assets/covers/time-x.jpg',
    path: "https://davi-byte-29.github.io/Time-X/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "traicao-espacial", name: "Traição Espacial",
    description: "Aventura espacial para jogar com amigos, no mesmo aparelho ou online.",
    category: "Estratégia", cover: 'assets/covers/traicao-espacial.jpg',
    path: "https://davi-byte-29.github.io/Traicao-Espacial/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "turbo-demolition", name: "Turbo Demolition",
    description: "Batalha de carros para jogar com amigos, no mesmo aparelho ou online.",
    category: "Corrida", cover: 'assets/covers/turbo-demolition.jpg',
    path: "https://davi-byte-29.github.io/Turbo-Demolition/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "voo-infinito", name: "Voo Infinito",
    description: "Voo sem fim para jogar com amigos, no mesmo aparelho ou online.",
    category: "Ação", cover: 'assets/covers/voo-infinito.jpg',
    path: "https://davi-byte-29.github.io/Voo-Infinito/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "vortice-negro", name: "Vórtice Negro",
    description: "Arena de sobrevivência para jogar com amigos, no mesmo aparelho ou online.",
    category: "Ação", cover: 'assets/covers/vortice-negro.jpg',
    path: "https://davi-byte-29.github.io/Vortice-Negro/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "zona-de-respingo", name: "Zona de Respingo",
    description: "Disputa de tinta e respingos para jogar com amigos, no mesmo aparelho ou online.",
    category: "Ação", cover: 'assets/covers/zona-de-respingo.jpg',
    path: "https://davi-byte-29.github.io/Zona-de-Respingo/", type: 'iframe', mode: 'online',
    instructions: "Abra o jogo e siga as instruções na tela. Jogue no mesmo aparelho (Modo Local) ou crie uma sala online e passe o código ou o link aos amigos.",
    featured: false, added: '2026-10-30'
  },
  {
    id: "mina-infinita", name: "Mina Infinita",
    description: "Quebra-cabeça de pontos e recorde: aproveite cada peça e dure o máximo que puder.",
    category: "Quebra-cabeça", cover: 'assets/covers/mina-infinita.jpg',
    path: "https://davi-byte-29.github.io/Mina-Infinita/", type: 'iframe', mode: 'offline',
    instructions: "Observe a peça indicada em PRÓXIMO e encaixe cada uma com cuidado para somar pontos e bater o seu recorde. A partida termina quando o sistema falha.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "falling-block", name: "Falling Block",
    description: "Blocos caindo: encaixe as peças, complete linhas e suba de nível.",
    category: "Quebra-cabeça", cover: 'assets/covers/falling-block.jpg',
    path: "https://davi-byte-29.github.io/Falling-Block/", type: 'iframe', mode: 'offline',
    instructions: "Mover: ← →. Girar: ↑ ou X (Z gira para o outro lado). Descer: ↓. Queda direta: Espaço. Guardar peça: C. Pausa: P. No celular, jogue por toque.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "spiral-drop", name: "Spiral Drop",
    description: "Gire a torre e faça a bola cair pelos vãos sem tocar nas peças perigosas.",
    category: "Ação", cover: 'assets/covers/spiral-drop.jpg',
    path: "https://davi-byte-29.github.io/Spiral-Drop/", type: 'iframe', mode: 'offline',
    instructions: "Arraste, ou use as setas, para girar a torre e cair pelos vãos. Peças listradas são perigosas. Com 3 vãos seguidos você ativa o modo fogo, e a bola destrói qualquer peça.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "casa-colorida", name: "Casa Colorida",
    description: "Mova o pincel e pinte toda a casa, nível após nível.",
    category: "Quebra-cabeça", cover: 'assets/covers/casa-colorida.jpg',
    path: "https://davi-byte-29.github.io/Casa-Colorida/", type: 'iframe', mode: 'offline',
    instructions: "Deslize o dedo ou use as setas para mover o pincel e pintar a casa inteira. Use Desfazer para voltar uma jogada e Reiniciar para recomeçar o nível.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "brick-smash", name: "Brick Smash",
    description: "Quebre os tijolos com a bola e não deixe ela cair.",
    category: "Ação", cover: 'assets/covers/brick-smash.jpg',
    path: "https://davi-byte-29.github.io/Brick-Smash/", type: 'iframe', mode: 'offline',
    instructions: "Mova a raquete com o dedo ou o mouse para rebater a bola e quebrar os tijolos. Toque na tela para começar.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "color-connect", name: "Color Connect",
    description: "Ligue os pontos da mesma cor e preencha todas as casas do tabuleiro.",
    category: "Quebra-cabeça", cover: 'assets/covers/color-connect.jpg',
    path: "https://davi-byte-29.github.io/Color-Connect/", type: 'iframe', mode: 'offline',
    instructions: "Arraste de um ponto até o outro da mesma cor e preencha todas as casas. Use ↻ para reiniciar o nível e 💡 para pedir uma dica.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "enigma-das-palavras", name: "Enigma das Palavras",
    description: "Jogo de palavras em níveis: descubra as palavras do enigma.",
    category: "Quebra-cabeça", cover: 'assets/covers/enigma-das-palavras.jpg',
    path: "https://davi-byte-29.github.io/Enigma-das-Palavras/", type: 'iframe', mode: 'offline',
    instructions: "Forme as palavras do enigma de cada nível para avançar. Toque em Próximo nível quando completar.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "fuga-nas-alturas", name: "Fuga nas Alturas",
    description: "Fuja pelas alturas e vá o mais longe que conseguir.",
    category: "Ação", cover: 'assets/covers/fuga-nas-alturas.jpg',
    path: "https://davi-byte-29.github.io/Fuga-nas-Alturas/", type: 'iframe', mode: 'offline',
    instructions: "Toque na tela para começar e siga as instruções que aparecem no jogo.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "reino-dos-doces", name: "Reino dos Doces",
    description: "Três jogos em um: pares, bolos e um mistério de cores.",
    category: "Quebra-cabeça", cover: 'assets/covers/reino-dos-doces.jpg',
    path: "https://davi-byte-29.github.io/Reino-dos-Doces/", type: 'iframe', mode: 'offline',
    instructions: "Escolha um módulo. Purble Pairs: encontre os pares (Fácil, Normal ou Difícil). Comfy Cakes: monte o bolo do pedido e toque em Entregar. Purble Shop: descubra o Purble testando combinações (✔ cor certa, item certo; ✖ cor certa, item errado).",
    featured: false, added: '2026-10-31'
  },
  {
    id: "temple-escape", name: "Temple Escape",
    description: "Fuja do templo coletando moedas e fase após fase.",
    category: "Aventura", cover: 'assets/covers/temple-escape.jpg',
    path: "https://davi-byte-29.github.io/Temple-Escape/", type: 'iframe', mode: 'offline',
    instructions: "Deslize o dedo, use as setas ou WASD para se mover, colete moedas e avance de fase.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "tile-master", name: "Tile Master",
    description: "Encontre os pares de peças e suba de nível.",
    category: "Quebra-cabeça", cover: 'assets/covers/tile-master.jpg',
    path: "https://davi-byte-29.github.io/Tile-Master/", type: 'iframe', mode: 'offline',
    instructions: "Toque nas peças para encontrar pares e pontuar. Toque em Continuar para seguir para o próximo nível.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "tower", name: "Tower",
    description: "Toque para começar e vá o mais alto que conseguir.",
    category: "Ação", cover: 'assets/covers/tower.jpg',
    path: "https://davi-byte-29.github.io/Tower/", type: 'iframe', mode: 'offline',
    instructions: "Toque na tela para começar e siga as instruções que aparecem no jogo.",
    featured: false, added: '2026-10-31'
  },
  {
    id: "night-dash", name: "Night Dash",
    description: "Corra de skate pelos telhados da cidade neon, pule os obstáculos e colete moedas.",
    category: "Ação", cover: 'assets/covers/night-dash.jpg',
    path: "https://davi-byte-29.github.io/Night-Dash/", type: 'iframe', mode: 'offline',
    instructions: "Toque na tela (ou use Espaço, ↑ ou W) para começar e pular. Segure para pular mais alto e solte para um pulo curto. Evite as pedras e os buracos, colete moedas e bata seu recorde.",
    featured: false, added: '2026-11-04'
  },
  {
    id: "neon-rush", name: "Neon Rush",
    description: "Corrida infinita com ranking: desvie dos trens, pule barreiras e entre no placar de recordes.",
    category: "Ação", cover: 'assets/covers/neon-rush.jpg',
    path: "https://neon-rush.gt.tc/?i=1", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Setas ou A/D mudam de trilho, ↑ ou Espaço pula e ↓ rola por baixo das barras. Pegue ímã, escudo e pontos x2. No celular, deslize a tela. Faça o maior número de pontos para entrar no top 3 do ranking.",
    featured: false, records: true, added: '2026-11-04'
  },
  {
    id: "cannon-burst", name: "Cannon Burst",
    description: "Mova o canhão que atira sozinho, quebre as bolas numeradas e colete moedas.",
    category: "Ação", cover: 'assets/covers/cannon-burst.jpg',
    path: "https://davi-byte-29.github.io/Cannon-Burst/", type: 'iframe', mode: 'offline',
    instructions: "Arraste o dedo (ou use ← →) para mover o canhão. Ele atira sozinho! Quebre as bolas numeradas antes que elas cheguem até você e pegue as moedas.",
    featured: false, added: '2026-11-05'
  },
  {
    id: "fast-road", name: "Fast Road",
    description: "Corra por colinas, pegue moedas e vá o mais longe que puder antes que o tempo acabe.",
    category: "Corrida", cover: 'assets/covers/fast-road.jpg',
    path: "https://davi-byte-29.github.io/Fast-Road/", type: 'iframe', mode: 'offline',
    instructions: "O carro acelera sozinho. Use ◀ (ou ← / A) para frear e inclinar para trás e ▶ (ou → / D) para inclinar para frente. Ele flutua quando sobe muito. Não capote!",
    featured: false, added: '2026-11-05'
  },
  {
    id: "labirinto-colorido", name: "Labirinto Colorido",
    description: "Chegue até a bandeira e descubra o desenho que você está pintando pelo caminho.",
    category: "Quebra-cabeça", cover: 'assets/covers/labirinto-colorido.jpg',
    path: "https://davi-byte-29.github.io/Labirinto-Colorido/", type: 'iframe', mode: 'offline',
    instructions: "Use as setas (ou deslize o dedo) para andar pelo labirinto até a bandeira 🏁. O piso por onde você passa fica colorido e revela um desenho ao final de cada fase.",
    featured: false, added: '2026-11-05'
  },
  {
    id: "upventure", name: "Upventure",
    description: "Suba o mais alto que conseguir nesta aventura vertical.",
    category: "Ação", cover: 'assets/covers/upventure.jpg',
    path: "https://davi-byte-29.github.io/Upventure/", type: 'iframe', mode: 'offline',
    instructions: "Toque na tela para começar e siga as instruções que aparecem no jogo.",
    featured: false, added: '2026-11-05'
  },
  {
    id: "rapidex", name: "Rapidex",
    description: "Jogo de palavras multiplayer: dispute com amigos em salas online.",
    category: "Quebra-cabeça", cover: 'assets/covers/rapidex.jpg',
    path: "https://davi-byte-29.github.io/Rapidex/", type: 'iframe', mode: 'online',
    instructions: "Crie uma sala e envie o código aos amigos, ou entre em uma sala existente. Seja rápido com as palavras para pontuar mais que os outros jogadores.",
    featured: false, added: '2026-11-06'
  },
  {
    id: "esconde-esconde", name: "Esconde Esconde",
    description: "Um caça, os outros somem. Computador e celular jogam juntos, local ou online.",
    category: "Ação", cover: 'assets/covers/esconde-esconde.jpg',
    path: "https://davi-byte-29.github.io/Sumiu-do-Mapa/", type: 'iframe', mode: 'online',
    instructions: "Cada rodada tem um pegador. Ele fica de olhos fechados por 10 segundos enquanto os outros se escondem. Depois ele caça com visão limitada: quem está na zona de camuflagem (área listrada) só aparece se ele chegar bem perto. Encostou, pegou. Todo mundo é pegador uma vez. Computador: WASD ou setas. Celular: toque e arraste na tela. Crie uma sala online e passe o código aos amigos, ou jogue no Modo Local.",
    featured: false, added: '2026-11-06'
  },
  {
    id: "sapo-na-lagoa", name: "Sapo na Lagoa",
    description: "Puxe, solte e lance seu sapo para pegar moscas. Dispute com amigos online.",
    category: "Ação", cover: 'assets/covers/sapo-na-lagoa.jpg',
    path: "https://davi-byte-29.github.io/Sapo-na-Lagoa/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Cada jogador usa o próprio sapo: toque nele, arraste para trás e solte para lançá-lo. Quanto mais puxar, mais longe ele pula. De 2 a 4 jogadores. Crie uma sala online e passe o código aos amigos, ou jogue no Modo Local.",
    players: 4, featured: false, added: '2026-11-09'
  },
  {
    id: "ponto-aquatico", name: "Ponto Aquático",
    description: "Arraste para mirar, solte para atirar e marque mais pontos que os rivais. De 2 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/ponto-aquatico.jpg',
    path: "https://davi-byte-29.github.io/Ponto-Aquatico/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Cada jogador usa o seu lado da tela: arraste para mirar e solte para atirar. De 2 a 4 jogadores. Crie uma sala online e envie o código ou o link de convite, ou jogue no Modo Local.",
    players: 4, featured: false, added: '2026-11-09'
  },
  {
    id: "dominio-redondo", name: "Domínio Redondo",
    description: "Explosões em cadeia: domine o tabuleiro eliminando as casas dos adversários.",
    category: "Estratégia", cover: 'assets/covers/dominio-redondo.jpg',
    path: "https://davi-byte-29.github.io/Dominio-Redondo/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Na primeira jogada, toque em uma casa vazia (recebe 3 pontos). Depois, toque nas suas casas para somar 1 ponto. Com 4 pontos a casa explode e conquista as vizinhas, podendo gerar reações em cadeia. Vence quem eliminar todas as casas dos adversários. De 1 a 3 jogadores, com robô no Modo Local.",
    players: 3, featured: false, added: '2026-11-09'
  },
  {
    id: "ultima-dica", name: "Última Dica",
    description: "Descubra quem, onde ou o quê com o mínimo de pistas. Quanto antes acertar, mais pontos. De 2 a 16 jogadores.",
    category: "Quebra-cabeça", cover: 'assets/covers/ultima-dica.jpg',
    path: "https://davi-byte-29.github.io/Ultima-Dica/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Cada rodada tem uma carta secreta com 20 dicas, da mais difícil à mais fácil. Na sua vez, dê um palpite ou passe. Acertar na dica 1 vale 20 pontos; na dica 20, 1 ponto. No online, quem demorar mais de 60 segundos perde a vez. Vence quem tiver mais pontos no fim. De 2 a 16 jogadores.",
    players: 16, featured: false, added: '2026-11-09'
  },
  {
    id: "pista-visual", name: "Pista Visual",
    description: "Faça mímica e seu time adivinha! Jogo de times online ou passando o celular. De 2 a 20 jogadores.",
    category: "Quebra-cabeça", cover: 'assets/covers/pista-visual.jpg',
    path: "https://davi-byte-29.github.io/Pista-Visual/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Os jogadores são divididos em times. Na sua vez, um jogador vira o mímico e vê a palavra secreta: só pode fazer gestos, sem falar, sem sons e sem apontar objetos. O time adivinha antes do tempo acabar; cada acerto vale 1 ponto, e dá para pular até 3 palavras. De 2 a 20 jogadores.",
    players: 20, featured: false, added: '2026-11-09'
  },
  {
    id: "caca-robo", name: "Caça Robô",
    description: "Toque nos robôs da sua cor antes que eles fujam. De 2 a 4 jogadores.",
    category: "Ação", cover: 'assets/covers/caca-robo.jpg',
    path: "https://davi-byte-29.github.io/Caca-Robo/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Cada jogador escolhe uma cor e toca nos robôs dela antes que fujam. De 2 a 4 jogadores, em qualquer aparelho. Crie uma sala online e envie o código ou o link, ou jogue no Modo Local.",
    players: 4, featured: false, added: '2026-11-09'
  },
  {
    id: "dunk-masters", name: "Dunk Masters",
    description: "Basquete cabeçudo 1 contra 1: roube a bola, arremesse e enterre.",
    category: "Esportes", cover: 'assets/covers/dunk-masters.jpg',
    path: "https://davi-byte-29.github.io/Dunk-Masters/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Online: use os botões na tela (◀ ▶ mover, 👟 pular, ✋ arremessar/roubar, 💨 dash). Encoste na bola para pegar, bata para arremessar ou roubar e pule perto da cesta para enterrar. No teclado (Modo Local): P1 = A D W F e S (dash); P2 = ← → ↑ L e ↓ (dash).",
    players: 2, featured: false, added: '2026-11-09'
  },
  {
    id: "penalti-de-ouro", name: "Pênalti de Ouro",
    description: "Um chuta, o outro defende. Quem fizer 5 gols primeiro leva o troféu.",
    category: "Esportes", cover: 'assets/covers/penalti-de-ouro.jpg',
    path: "https://davi-byte-29.github.io/Penalti-de-Ouro/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Um jogador chuta e o outro defende. Escolha o canto, pare a barra de força na faixa verde e marque 5 gols primeiro. Crie uma sala online e envie o código ou o link ao outro jogador; cada um joga no seu aparelho.",
    players: 2, featured: false, added: '2026-11-09'
  },
  {
    id: "organizando-pecas", name: "Organizando Peças",
    description: "Deslize as peças até colocá-las em ordem, no menor tempo e com poucos movimentos.",
    category: "Quebra-cabeça", cover: 'assets/covers/organizando-pecas.jpg',
    path: "https://davi-byte-29.github.io/Organizando-Pecas/", type: 'iframe', mode: 'offline',
    instructions: "Escolha o tamanho do tabuleiro (3 × 3, 4 × 4 ou 5 × 5). Toque numa peça ao lado do espaço vazio para deslizá-la (as setas do teclado também funcionam) e deixe tudo em ordem. Use Embaralhar para recomeçar e Ver imagem para consultar o resultado final. Tente bater o recorde de tempo e de movimentos.",
    featured: false, added: '2026-11-09'
  },
  {
    id: "batalha-na-rede", name: "Batalha na Rede",
    description: "Vôlei futurista 1 contra 1. O primeiro a fazer 7 pontos vence. De 2 jogadores.",
    category: "Esportes", cover: 'assets/covers/batalha-na-rede.jpg',
    path: "https://davi-byte-29.github.io/Batalha-na-Rede/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Vôlei futurista para dois jogadores: o primeiro a fazer 7 pontos vence. Crie uma sala online e envie o código ou o link ao outro jogador; cada um joga no seu aparelho (um no computador, o outro no celular, por exemplo). No Modo Local, o Jogador 1 usa A D W e o Jogador 2 usa ← → ↑, ou os botões na tela.",
    players: 2, featured: false, added: '2026-11-09'
  },
  {
    id: "polar-diner", name: "Polar Diner",
    description: "Ajude a servir os pinguins famintos no restaurante espacial antes que o tempo acabe.",
    category: "Estratégia", cover: 'assets/covers/polar-diner.jpg',
    path: "https://davi-byte-29.github.io/Polar-Diner/", type: 'iframe', mode: 'offline',
    instructions: "Clique num pinguim na carpete e depois numa cadeira vazia. Clique no cliente sentado para anotar o pedido, pegue o item no balcão (até 3) e leve ao cliente. Recolha o dinheiro da mesa e use o Lixo para limpar a bandeja. Bata a meta de cada dia.",
    featured: false, added: '2026-11-10'
  },
  {
    id: "arrow-flow", name: "Arrow Flow",
    description: "Toque nas setas na ordem certa para liberar o tabuleiro, sem perder suas 3 vidas.",
    category: "Quebra-cabeça", cover: 'assets/covers/arrow-flow.jpg',
    path: "https://davi-byte-29.github.io/Arrow-Flow/", type: 'iframe', mode: 'offline',
    instructions: "Toque numa seta para soltá-la na direção em que ela aponta. Se algo estiver no caminho, você perde uma das 3 vidas. Libere todas as setas para passar de nível, do Fácil ao mais difícil. Use o botão de reiniciar se travar.",
    featured: false, added: '2026-11-10'
  },
  {
    id: "dragon-fight", name: "Dragon Fight",
    description: "Abata 15 serpentes do céu em duelos de pixel art contra dragões gigantes.",
    category: "Ação", cover: 'assets/covers/dragon-fight.jpg',
    path: "https://davi-byte-29.github.io/Dragon-Fight/", type: 'iframe', mode: 'offline',
    instructions: "Teclado: ← → andar, ↑ pular, ↓ segurar, ESPAÇO atacar e ENTER para iniciar. No celular, use os botões na tela. Acerte os alvos da serpente antes que seu HP acabe e abata as 15 serpentes.",
    featured: false, added: '2026-11-10'
  },
  {
    id: "forma-certa", name: "Forma Certa",
    description: "Monte a silhueta com peças geométricas girando e espelhando cada uma, em 20 níveis.",
    category: "Quebra-cabeça", cover: 'assets/covers/forma-certa.jpg',
    path: "https://davi-byte-29.github.io/Forma-Certa/", type: 'iframe', mode: 'offline',
    instructions: "Arraste as peças até preencher toda a silhueta. Use Girar e Espelhar para virar cada peça, Dica para uma ajuda e Nova forma para trocar o desafio. Conclua os 20 níveis com o mínimo de jogadas.",
    featured: false, added: '2026-11-10'
  },
  {
    id: "racket-clash", name: "Racket Clash",
    description: "Duelo de raquetes estilo air hockey: rebata a bola e marque mais pontos que o rival.",
    category: "Esportes", cover: 'assets/covers/racket-clash.jpg',
    path: "https://davi-byte-29.github.io/Racket-Clash/", type: 'iframe', mode: 'online',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation',
    instructions: "Mova sua raquete para rebater a bola para o lado do adversário. Pressione ESPAÇO ou clique para sacar. No Modo Online, crie uma sala e envie o código ao amigo; cada um joga no seu aparelho. No Modo Local, jogue em 2 jogadores ou contra o robô.",
    players: 2, featured: false, added: '2026-11-10'
  }
];
