/* ============================================================================
   CONFIGURAÇÃO CENTRAL DO SITE — PRENDA DE NATAL PARA A CF
   (Comissão de Faina · Engenharia Informática · Universidade de Aveiro)

   Este ficheiro guarda os textos principais, a música, as palavras das luzinhas
   e o link da surpresa final (o jogo FNAF).
   Podes editar diretamente aqui no GitHub sem mexer no layout!
   ============================================================================ */

window.FAINA_CONFIG = {
  /* --------------------------------------------------------------------------
     REPOSITÓRIO GITHUB (OPCIONAL)
     Quando o site estiver no GitHub, cola aqui o URL do repositório
     (ex.: 'https://github.com/teu-utilizador/prenda-cf-faina').
     Se deixares vazio, os modais mostram o código pronto a copiar na mesma.
     -------------------------------------------------------------------------- */
  githubRepo: 'https://github.com/diogo-c-santos/advento-ei-24',

  /* --------------------------------------------------------------------------
     MÚSICA DE NATAL
     Coloca o ficheiro MP3 na mesma pasta do index.html com este nome.
     -------------------------------------------------------------------------- */
  musica: {
    ficheiro: 'musica-natal.mp3',
    titulo: 'Música de Natal',
    volumeInicial: 0.45,
  },

  /* --------------------------------------------------------------------------
     CARTA COLETIVA DO CORAÇÃO PARA A CF
     Rever e ajustar à vontade com toda a malta!
     -------------------------------------------------------------------------- */
  carta: {
    data: 'Aveiro, 24 de Dezembro',
    saudacao: 'Querida Comissão de Faina,',
    paragrafos: [
      'Chegámos ao Dia 24 e queríamos fazer-vos algo diferente: um cantinho nosso, construído em conjunto por todos os vossos aluviões, para vos agradecer de verdade por tudo o que fizeram por nós neste semestre em Aveiro.',
      'Obrigado por nos receberem desde o primeiro dia, por toda a paciência, pelas noites frias no campus que acabavam sempre em risos, pelos jantares, pelos momentos de Faina e por estarem sempre presentes quando precisávamos de ajuda ou de uma boa gargalhada.',
      'Entrar em Engenharia Informática numa cidade nova podia ter sido intimidante, mas vocês transformaram tudo numa família. Cada foto, cada história e cada pequena nota neste site é um bocadinho do carinho que guardamos por vocês.',
      'Que este Natal vos traga descanso merecido, mesa cheia, bons momentos com quem mais gostam e um novo ano cheio de conquistas. E ah... se descerem até ao fim da página, deixámos lá uma última surpresa feita a pensar em vocês!',
    ],
    fecho: 'Com todo o carinho,',
    assinatura: 'Os vossos Aluviões de EI',
  },

  /* Palavras curtas que sobem ao clicar nas luzinhas do topo */
  palavrasLuzinhas: [
    'Feliz Natal',
    'Obrigado CF',
    'Faina',
    'Aveiro',
    'Aluviões',
    'Patrões',
    'Amizade',
    'Jantares',
    'EI · UA',
    'Família',
  ],

  /* --------------------------------------------------------------------------
     A SURPRESA FINAL — JOGO MODIFICADO DE FIVE NIGHTS AT FREDDY'S
     ATENÇÃO: SUBSTITUI '[COLAR_AQUI_O_LINK_DE_TRANSFERENCIA]' PELO LINK REAL!
     -------------------------------------------------------------------------- */
  surpresaFinal: {
    badge: 'Edição Especial · Natal',
    titulo: "Five Nights at Freddy's — Edição Especial",
    subtitulo: 'A última prenda do Dia 24',
    nota: 'Para as noites em que vos apetece tudo menos dormir... feito com muito carinho pelos vossos aluviões! Sobrevivam até às 6h da manhã — boa sorte!',
    textoBotao: 'Transferir o Jogo',
    linkTransferencia: '[COLAR_AQUI_O_LINK_DE_TRANSFERENCIA]',
  },
};
