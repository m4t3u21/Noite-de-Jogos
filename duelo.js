/* Base de dados do modo Duelo (Quem é mais pica?).
   Só nome + link da foto: a foto é buscada na internet na hora do duelo,
   nada fica salvo no aparelho de quem joga nem neste repositório.
   Fotos: thumbnails do Wikimedia Commons (licença livre), via Wikipedia,
   verificadas em 23/12/2026. Para adicionar alguém, copie uma linha e
   troque nome e foto. */
const DUELO = {
  categorias: [
    {
      id: 'jogadores',
      nome: 'Jogadores de futebol',
      icone: 'bola',
      itens: [
      { nome: "Cristiano Ronaldo", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg" },
      { nome: "Messi", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lionel_Messi_Argentina_v_Egypt_7_July_2026-112%28cropped%29.jpg/500px-Lionel_Messi_Argentina_v_Egypt_7_July_2026-112%28cropped%29.jpg" },
      { nome: "Neymar", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg" },
      { nome: "Pelé", foto: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Pele_con_brasil_%28cropped%29.jpg" },
      { nome: "Ronaldo Fenômeno", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg" },
      { nome: "Ronaldinho Gaúcho", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg" },
      { nome: "Marta", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/NC_Courage_vs_Orlando_Pride_%28Jun_2024%29_073_%28cropped%29.jpg/500px-NC_Courage_vs_Orlando_Pride_%28Jun_2024%29_073_%28cropped%29.jpg" },
      { nome: "Vini Jr.", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/500px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg" },
      { nome: "Mbappé", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Kylian_Mbappe_France_v_Senegal_16_June_2026-354_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-354_%28cropped%29.jpg" },
      { nome: "Erling Haaland", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg" },
      { nome: "Mohamed Salah", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg" },
      { nome: "Kevin De Bruyne", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg" },
      { nome: "Harry Kane", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg" },
      { nome: "Jude Bellingham", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Jude_Bellingham_England_v_Ghana_23_June_2026-061.jpg/500px-Jude_Bellingham_England_v_Ghana_23_June_2026-061.jpg" },
      { nome: "Lamine Yamal", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lamine_Yamal_France_v_Spain_7.24.26-142.jpg/500px-Lamine_Yamal_France_v_Spain_7.24.26-142.jpg" },
      { nome: "Robert Lewandowski", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Robert_Lewandoski%2C_jugador_del_FCBarcelona_durant_la_gira_de_pretemporada_a_EUA._%2805-08-2024%29_%28cropped%29.jpg/500px-Robert_Lewandoski%2C_jugador_del_FCBarcelona_durant_la_gira_de_pretemporada_a_EUA._%2805-08-2024%29_%28cropped%29.jpg" },
      { nome: "Karim Benzema", foto: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Karim_Benzema_2022_%28cropped%29.jpg" },
      { nome: "Luka Modrić", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg" },
      { nome: "Son Heung-min", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg/500px-Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg" },
      { nome: "Lautaro Martínez", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg/500px-Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg" },
      { nome: "Julián Álvarez", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg/500px-Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg" },
      { nome: "Alisson Becker", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Alisson_Becker_Brazil_V_Morocco_13_June_2026-9.jpg/500px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-9.jpg" },
      { nome: "Marquinhos", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg/500px-Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg" },
      { nome: "Thiago Silva", foto: "https://upload.wikimedia.org/wikipedia/commons/d/d4/2021_FIFA_Club_World_Cup_Final_-_14.jpg_%28non-blurred_version%29_%28Thiago_Silva_em_2021%29.jpg" },
      { nome: "Casemiro", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg/500px-Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg" },
      { nome: "Rodrygo", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Rodrygo_2023_%28cropped%29.jpg/500px-Rodrygo_2023_%28cropped%29.jpg" },
      { nome: "Raphinha", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg/500px-Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg" },
      { nome: "Endrick", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Team_Brazil_at_2026_FIFA_World_Cup_by_YantsImages_%28Endrick%29.jpg/500px-Team_Brazil_at_2026_FIFA_World_Cup_by_YantsImages_%28Endrick%29.jpg" },
      { nome: "Gabriel Jesus", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Gabriel_Jesus_850_1688.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Gabriel_Jesus_850_1688.jpg" },
      { nome: "Philippe Coutinho", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg" },
      { nome: "Marcelo", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marcelo_Vieira_in_2022.jpg/500px-Marcelo_Vieira_in_2022.jpg" },
      { nome: "Daniel Alves", foto: "https://upload.wikimedia.org/wikipedia/commons/d/dd/07_07_2019_Final_da_Copa_Am%C3%A9rica_2019_%2848226649586%29_%28cropped%29.jpg" },
      { nome: "Cafu", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/14_06_2019_Abertura_da_Copa_Am%C3%A9rica_Brasil_2019_%2848064408836%29_%28cropped%29.jpg/500px-14_06_2019_Abertura_da_Copa_Am%C3%A9rica_Brasil_2019_%2848064408836%29_%28cropped%29.jpg" },
      { nome: "Rivaldo", foto: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rivaldo.jpg" },
      { nome: "Romário", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29.jpg/500px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29.jpg" },
      { nome: "Kaká", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/500px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg" },
      { nome: "Zico", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Zico_2012_3.jpg/500px-Zico_2012_3.jpg" },
      { nome: "Zinedine Zidane", foto: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg" },
      { nome: "Diego Maradona", foto: "https://upload.wikimedia.org/wikipedia/commons/4/48/Argentina_celebrando_copa_%28cropped%29.jpg" },
      { nome: "Antoine Griezmann", foto: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Antoine_Griezmann_2018_FIFA_World_Cup_Trophy_%28cropped%29.jpg" },
      { nome: "Bukayo Saka", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Bukayo_Saka_England_v_Panama_27_June_26-108_%28cropped%29.jpg/500px-Bukayo_Saka_England_v_Panama_27_June_26-108_%28cropped%29.jpg" },
      { nome: "Jamal Musiala", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg/500px-Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg" },
      { nome: "Bruno Fernandes", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Bruno_Fernandes_Croatia_v_Portugal_2_July_2026-137.jpg/500px-Bruno_Fernandes_Croatia_v_Portugal_2_July_2026-137.jpg" },
      { nome: "Virgil van Dijk", foto: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Liverpool_vs._Chelsea%2C_UEFA_Super_Cup_2019-08-14_05_%28Virgil_Van_Dijk%29.jpg" },
      ]
    }
  ]
};
