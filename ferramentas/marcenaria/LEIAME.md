# Gerador de módulos (padrão Corte Cloud)

Recria balcões do Corte Cloud a partir de largura, altura e profundidade: peças, fitas, ferragens e furação.

    python3 modulos.py balcao --largura 900 --rodape 80 --json balcao.json
    python3 modulos.py gaveteiro --largura 450 --gavetas 3
    python3 teste.py      # confere com os originais

Como biblioteca: `from modulos import balcao, gaveteiro, grava_json`; `grava_json([m1, m2, ...], 'cozinha.json')` junta vários módulos num arquivo só.

Carregar no Corte Cloud (navegador do computador): Novo serviço > Serviço completo > Importar peças > **Carregar arquivo Cortecloud** > ligar cada material à chapa e à fita > Criar peças > conferir os furos no botão do olho.
Formato: https://apis.cortecloud.com.br/docs/en/guias/importacao-json/

## De onde vieram as regras
Lidas em serviços do próprio usuário: 24462521 (balcão 900 com rodapé, com minifix e cavilha; depois trocado por um gaveteiro de 500 com parafuso) e 24862289 (balcão 1000 e gaveta interna). `medidas_originais.json` guarda as marcas medidas nos desenhos (erro de leitura de até 1 mm).

- Interno = largura − 30. Fundo 15 mm em rasgo de 15,7 × 7,5 a 15 mm da borda de trás.
- Base: minifix e cavilha em 37/57 da frente, no meio (±10) e em 57/37 antes do rasgo. Altura do rodapé + 7,5.
- Travessa da frente 90 deitada (22 minifix, 68 cavilha); a de trás 100 em pé (22 e 78 cavilha, 50 minifix).
- Portas: folga 3; vão de 38 em cima para puxador perfil. Dobradiça a 100 das pontas; na porta esquerda, 10 mm mais alta. Calço na linha dos 37, ±16.
- Prateleira recuada 70, 4 cantoneiras; lado esquerdo deslocado 10 mm.
- Rodapé: frente recuada 20, o de trás a 40 do fundo da lateral, travessa no meio.
- Parafuso (`--fixacao parafuso`, padrão): base em 37, meio e 37 antes do rasgo; travessas em 22 e 68, e em 22 e 78; rodapé em 22 das bordas. Guia ø3 × 15 no topo e furo ø3 na lateral.
- Gaveteiro: frentes iguais com folga 3; caixa da gaveta 36 mais baixa que a frente e centrada nela; profundidade para 15 mm antes do fundo; contra frente e contra fundo 5 mm abaixo do topo das laterais; 13,5 de cada lado para a corrediça.
- Corrediça na linha do centro da frente: lateral em 37 + 0/64/128/320/448 da frente, gaveta em 34 + os mesmos.
- Gaveta: fixação em 22 da borda de cima e 22 antes do rasgo; rasgo do fundo a 10 mm de baixo. Frente presa por 3 parafusos.
- Travessa do rodapé: o de 500 veio sem, o de 900 veio com. O corte em 600 é escolha nossa.

## O que é suposição (o desenho não mostra)
Profundidades (cavilha 11 na face e 20 no topo, tambor 12,5, dobradiça 12,5, parafusos 10), furo da lateral passante no parafuso, corrediça diferente de 400 e 500, vão de perfil entre gavetas, porta única, fundo de 6 mm e puxador comum em balcão.
Ainda não faz: módulo com divisória interna (ex.: gavetas + portas na mesma caixa) nem canto.

## Tela Marcenaria no app

`dist/marcenaria-modulo.mjs` repete as regras do `modulos.py`, e `dist/marcenaria.mjs` é a tela. Ao mudar uma regra, mude nos dois e rode `node ferramentas/marcenaria/teste_app.mjs`, que compara os dois e confere o encaixe dos furos em 3D. Abre direto com `?marcenaria=1`.

## Módulo de canto (`canto`, original "Balcão L 2 portas" 900 × 700 × 800)

- Lido no serviço 24462521: 14 peças, 12,18 m de fita, 92 marcas de furo, 6 cantoneiras e 4 dobradiças 165°. Tudo confere com o gerado.
- Montagem do original: parafuso 4,0×35 e cavilha juntos. A emenda, a base y e a travessa y só levam cavilha, então vão com cola.
- No original a ponta da porta esquerda fica atrás da direita e não abre sozinha.
- `--portas-canto livres` (padrão): régua fixa em L no canto, 37 mm à vista de cada lado. É desenho nosso, não vem do Corte Cloud.
- Deduzido: profundidade diferente de 350, régua e a fixação dela.
- `teste_app.mjs` gira cada porta de 1 a 105° com o puxador e confere que ela não encosta na outra fechada nem na régua.

## Ferragens com o nome do orçamento

Parafusos chatos 4,0×16, 4,0×25 e 4,0×35 e cavilha 8×30 em pacote de 100. Puxador perfil 15-35 em barra de 3 m. Puxador alça 128 mm: o Corte Cloud não fura para ele. O formato dos puxadores no 3D é ilustrativo.

## Cozinha completa (`dist/conjunto.mjs` e `dist/conjunto-modelo.mjs`)

Abre com `?conjunto=1`. Junta os balcões do serviço 24891055 (`raiox12.mjs`) com aéreos e moldura (tamponamento) de projeto nosso. O modelo guarda também a ordem de montagem (`JUNTO`), o que existe na parede da pia (`PONTOS`, `PROIBIDO`, medido em fotos) e os dados da aba Obra (`m.obra`).

Balcões: diferem do orçamento 24891055 (72 peças, R$ 3.066,15) em dois pontos, então o preço tem que ser refeito.
- `canto:'movel'` (padrão): o balcão da pia vai até o canto, com 152 cm, montante para a porta, fechamento e prateleira. `canto:'vazio'` volta ao canto fechado do orçamento.
- Fundo também nos temperos e no porta-pano. Com ele, a gaveta dos temperos tem 498 mm e corrediça de 45.
- As peças escondidas (montante, fechamento, prateleira e os dois fundos) são em frapê: cabem na sobra da chapa, 273,5 × 46,8 e 68,8 × 65,9 cm.

`node ferramentas/marcenaria/teste_conjunto.mjs` roda em 10 configurações e confere:
- medidas, eixos, colisões e o par de cada furo;
- nenhuma peça sem fixação, nenhum balcão ou aéreo sem fundo;
- nenhum parafuso saindo do outro lado, batendo em outro ou embaixo do calço da dobradiça;
- parafusos de parede fora do cano, do fio e do rejunte;
- cada grupo entrando pelo lado previsto (`f` frente, `c` cima, `b` baixo, `d` diagonal) sem bater no que já está no lugar;
- espaço livre atrás de cada parafuso para a parafusadeira;
- portas abrindo 95° ou mais (90° na porta com `limite`, que leva limitador).

Regras e suposições
- Aéreos a 165 cm do chão, 18 mm, fundo 6 em rasgo, 32 de profundidade (45 na coluna do micro-ondas e na geladeira). Portas 2 mm à frente da caixa; a moldura avança 20 mm e fica rente.
- Parafuso de parede 6×90 com bucha 10: atravessa o fundo e a travessa. Todos na mesma altura, 6,8 cm abaixo do topo das caixas.
- Depurador de 80 × 14 num vão de 81, com a base alinhada à dos aéreos, entre 70 e 80 cm do granito. A porta dele só abre para cima se o topo ficar até 216 cm; acima disso são duas.
- Micro-ondas a 118 cm do chão, com 10 cm livres até uma prateleira de 37 de fundo, afastada 10 da parede (o manual pede 30 em cima); sobre ela, vão aberto de 17,4 cm. Armário da geladeira com 8 cm de folga sobre ela, de 25 a 45 de altura.
- `cab` = parafuso posto na obra; `chao` = apertado antes de subir; `banca` = apertado na bancada.
- A medir: teto 270 (foto), geladeira 180, depurador 80 × 14, micro-ondas 53,9 × 30 × 42,4.
- Dois arquivos JSON, balcões e aéreos com moldura, sem a passagem do cabo; ainda não foram carregados no Corte Cloud.

Orçamento dos balcões com canto e fundos: serviço 24896692 (Modullar, 24/12/2026), R$ 3.304,74, 77 peças, não autorizado. As peças com menos de 200 mm dos temperos e do porta-pano foram sem usinagem.

## Depois do orçamento 24896692 (26/12/2026)

`modelo({folgas:true})`, usado na Cozinha completa. Eram 78 peças; o preço refeito está no fim deste arquivo.
- Montante central na pia, 664 × 100, a 106,1 cm do canto, com pé embaixo; os pés do meio foram para baixo do outro montante. Conta de resistência no 3D Builds: com pedra de 20 mm passa 50 kg na borda e reprova 100 kg.
- Prateleiras com 2 mm a menos: a lista do Corte Cloud traz a prateleira do tamanho exato do vão (776 e 929).
- Fundos das caixas com 2 mm a menos na largura. O rasgo da gaveta tem 8 mm e o fundo dela entra 7,5, então a gaveta já tem 1 mm de folga e ficou igual. A profundidade do rasgo das caixas não aparece nas preferências.
- Canto da geladeira com 95 cm: sobram 3 cm na parede do fundo.
- Corte Cloud: serviço 24899062. O editor de módulos precisa de WebGL.

Janela no fundo da pia: abertura de 30 × 30 cm em volta do esgoto (medido com trena: 102 cm do canto, 48 cm do chão), cortada em casa. Tampa de 36 × 36 cm por dentro, com 4 parafusos e furo de 6 cm para o cano. O fundo é pedido inteiro; a tampa é uma peça a mais (79 no total dos balcões).

Bancada em L (26/12/2026), `modelo({emL:true})`, sempre ligado na Cozinha completa. Balcões: 63 peças na época.
- Saiu o porta-tempero e o braço de pedra de 59 × 27 cm. O armário do canto tem duas portas de 39,5 cm e um fechamento de uns 18 cm até a parede, pedido com 19 para aparar.
- A porta aberta chega a 96,3 cm da parede do fundo e a geladeira começa a 98: sobra 1,7 cm. Depende da largura de 63 da geladeira.
- Calço do vão, 700 × 69: em pé no fundo do vão de 7 cm entre a pia e o gaveteiro, com 3 parafusos por dentro de cada móvel.
- Nicho do micro-ondas com piso a 118 cm (28,7 livres sobre o granito), prateleira a 158 (37 de fundo, a 10 da parede) e armário de 56 cm de altura em cima, fechado embaixo por chapa de moldura na linha do armário do depurador (177,2 a 179).
- Forno elétrico: fora do projeto.

Temperos na ponta da pia e 4 gavetas (26/12/2026), ainda no `emL`. Balcões: 79 peças.
- O porta-pano de 15 deu lugar ao módulo de temperos de 20 (147 a 167 cm do canto), o mesmo de antes, virado para o corredor. O balcão da pia passou de 152 para 147 cm: duas portas de 42,05 cm e o montante central a 104,5 cm do canto, com o pé embaixo. A janela do esgoto e a cuba não mudaram.
- Bandejas dos temperos por dentro: 10,1 × 46,2 cm. Cabem 26 cm de altura na de baixo e 32 na de cima.
- Quatro gavetas iguais, frente de 13,6 cm. Por dentro: 35,7 × 46,2 cm, laterais com 9,6 cm úteis.
- `LUGAR(comCanto)` diz onde começa cada balcão; os pés saem dela.

## Canto dos aéreos e moldura (27/12/2026, depois dos orçamentos, ainda sem preço)

- Canto em L, um móvel só, como o módulo "Aéreo L 2 portas" da central (serviço de teste 24903303, só para ler as peças: 726 × 697 × 713 dá 15 peças retas). Base, tampo e prateleira em duas peças que se encontram no canto; costas de 18 mm na parede da pia. As portas giram nas pontas. As réguas do canto saíram. A largura da porta da esquerda é nossa (as duas abrem sozinhas); a do módulo passa por trás da outra e vem sem puxador. Na central, a prateleira tem 225 mm de fundo; aqui, 280.
- Medidas: canto 69,5 × 66,8; gavetas 35,5; pia 1 com uma porta; pia 2 com duas. Portas do fundo com 35 e da pia com 32.
- **Não esquecer no próximo orçamento:** as duas portas do canto abrem 155° e pedem 4 dobradiças de 155° ou 165°, no lugar das de 110° que a central põe sozinha. Conferir a furação do modelo.
- **Ordem (decidida pelo dono em 27/12, depois da pesquisa):** sarrafos, armários, moldura por último, parafusada por dentro das caixas. Antes a ideia era a moldura primeiro, com ripas embaixo e cantoneiras em cima; saiu.
- Sarrafo de 12 × 70 (duas tiras de MDF 6 mm coladas, da sobra; a central não vende pinus) por armário, dentro do vão de 18 mm atrás do fundo, com a travessa de fixação pousada nele. Fica para sempre. Todos com a borda de cima a 223,2 cm do chão. Não pode ser um só corrido: as laterais das caixas vão até a parede. Parafuso 5×50, bucha 8, cabeça embutida. As buchas 6×90 da travessa continuam.
- Canto com o mesmo fundo dos outros nas duas paredes (6 mm recuado). No lugar das costas de 18 mm: dois reforços em pé (80 e 100 mm), um no canto e outro em cima da emenda da base, e travessa de fixação no lado da pia. As cantoneiras de trás da prateleira pegam nos reforços. O arquivo da central aceita um rasgo por face, sempre ao longo de C: por isso o fundo do lado são duas peças, a do canto (664 × 295,5) sem rasgo, pregada nos reforços, e a do lado (678 × 337) no rasgo. Emendas de topo com minifix de haste dupla.
- `teste_arquivo.mjs [saida.json]` lê o arquivo da cozinha toda (`paraCentral(m,'tudo')`) pela regra da central e confere com o 3D. Gavetas: o parafuso de baixo subiu de 27 para 50,7 mm, porque caía no rasgo do fundo. Esgoto e passagem do cabo saem do arquivo: são de serra-copo.
- Extras da sobra (`EXTRAS`): ripas de 7 e 10 cm, ripa frapê de 12 e dois retalhos de teste. Moldura sem folga. Em cima, régua de 12 cm só na frente. As duas chapas de baixo se unem em L no chão com minifix; as réguas de cima também. A lateral do depurador entra entre as gavetas e o depurador, durante a montagem.

## Orçamentos atuais (Modullar, 26 e 27/12/2026, nenhum autorizado)

- **24905139, cozinha inteira com o cooktop à esquerda (Modullar, 27/12, o atual):** R$ 7.396,91 (material 4.138,70, serviço 3.258,21), não autorizado, sem frete e embalagem; o site avisa que há preços desatualizados. 208 peças, 128 com usinagem; 3 chapas frapê (uma sai numa linha separada, com fração), 5 brancas de 18, 1 de 6; fitas 81 m branca e 70 m frapê. Componentes: 4 de 165°, 4 curvas, 32 retas, 167 cavilhas, 47 cantoneiras, 6 trilhos 450, puxador 9100, parafusos 134 de 30, 276 de 35 e 356 de 16. A fita frapê tinha sido ligada à Frassino Almendra; trocada pela Frape Matt.
- **24905148, o mesmo na Guia do Marceneiro Londrina (27/12):** preço oculto até a central aprovar o vínculo, (43) 3371-9797. Mesmos componentes e chapas (tudo Arauco, frapê sem fração), fitas Proadec 87 m e 74 m, pacotes maiores (parafusos de 500 e 1000, puxador em barra de 6 m, 2 barras). Essa central não cola fita na ponta de peça estreita: tiradas L1 e L2 das réguas 1 (700 × 52), 2 (700 × 70) e da parede (700 × 70); colar à mão se a ponta aparecer.
- **Mudanças depois desses dois orçamentos (27/12), só na opção 'esq':** entrou a `Prateleira da cuba`, 831 × 411,3 em branco 18, topo a 36,3 do chão, fita nos 4 lados, 7 cantoneiras furadas na obra. Passa por baixo do sifão (uns 39,5, estimado). Para caber, a janela do esgoto ficou com 23,5 × 30 (39,5 a 63) e a tampa com 360 × 295. Próximo serviço: 209 peças, 128 com usinagem; componentes iguais aos do 24905139, mas 54 cantoneiras e 370 parafusos 4,0×16. Flecha com 20 kg espalhados: 0,2 mm.
- **Parafuso das quinas (27/12):** `PF` = 4,0×40 no 'esq' (252) e 4,0×35 no 'dir'; nas gavetinhas dos temperos seguem 24 de 4,0×35, porque o de 40 bate no da frente. Próximo pedido: 252 de 40, 24 de 35, 134 de 30, 370 de 16. Margens medidas: 4,0×40 no topo entra 22, com 7 mm de MDF de cada lado e no mínimo 28 à frente; 4,0×30 na face entra 12 e sobram 6; 4,0×16 sobram uns 3. O furo da central no topo tem 15 de fundo: aprofundar para 25 e alargar o de passagem para 4,5.
- A base da coluna do micro-ondas (teto do nicho, 568 × 450) passou para frapê: aparece de baixo. O arquivo muda só nisso.
- A fita frapê na borda das caixas foi testada e desfeita a pedido do dono: segue branca. Cores também não mudam.
- App: abre sempre no modelo atual (`ATUAL` em conjunto.mjs); os antigos ficam no botão Histórico (`VELHOS`), sem gravar o que se mexe neles. As 12 propostas (`#uShow`) saíram do menu e abrem por lá. Botão Granito tira pedra, cuba e cooktop do 3D e das vistas.
- **24904184, versão anterior, cooktop à direita (27/12, não autorizar: a divisória das gavetas está sem parafuso):** R$ 7.565,95 (material 4.340,40, serviço 3.225,55), não autorizado, sem frete e embalagem. 207 peças, 126 com usinagem; 3 chapas frapê, 5 brancas de 18 e 1 de 6. O dono carregou o arquivo e 7 peças foram recusadas: a central só usina com C a partir de 200 e L até 1000. Corrigido no serviço e no modelo. Componentes: dobradiças 30 retas, 4 curvas e 4 de 165°, 43 cantoneiras, 6 pares de trilho 450, 167 cavilhas, puxador 9100 mm (4 barras: 3 não bastam pelo corte), parafusos 138 de 30, 244 de 35 (agora são 252, mesmos 3 pacotes) e 340 de 16.
- Gavetas: a fita saía na borda de baixo (C1 com o rasgo); no modelo, C1 passou a ser a de cima. No serviço, a fita foi trocada para C2 nas 20 peças. Temperos: contra frente e contra fundo de 67 mm, sem rasgo, em cima do fundo inteiro (116 × 498,3), com 2 parafusos de 35 cada; fundo do móvel com 682, pousado na base. Os fundos de 1227 e 1447 vão sem o furo da cantoneira.
- Site: clicar na pistola da linha e em "Remover usinagem dessa peça" tira só a dela. Fixar a janela em 1211 × 908 evita erro de clique. O serviço 24904096 foi apagado pelo dono.
- 24904096, aéreos e moldura (27/12, apagado, feito com o arquivo do app): R$ 4.229,58 (material 2.348,71, serviço 1.880,87). 125 peças, 72 com usinagem, mesmas 5 chapas. O dono carregou o arquivo; ferragens postas na aba Componentes em unidades (puxador em mm; a central arredonda para pacotes): 22 dobradiças de 110°, 4 de 165°, 23 cantoneiras, 119 cavilhas, parafusos 104 de 30, 113 de 35 e 150 de 16, puxador 4461. O nome do serviço diz "aéreos e térreos", mas só tem os aéreos. Com os balcões (24903047): R$ 7.599,56. Na aba Componentes, o primeiro clique só dá foco; a lixeira apaga a linha em foco.
- 24903979, aéreos e moldura, por módulos (substituído): R$ 4.453,25 (material 2.434,20, serviço 2.019,05). 129 peças: 2 chapas frapê, 2 brancas de 18, 1 de 6; 22 dobradiças de 110°, 4 de 165° (entram sozinhas com o "Aéreo L 2 portas"), 100 minifix. Sarrafos e ripas como "Fundo avulso"; moldura como "Tampo avulso" com Preferências > Avançadas > Dispositivos de montagem > "Sem furação", menos as chapas de 1049 e 1312 (emenda do L) e as duas de 604 × 470.
  Diferenças do projeto: no canto, costas de 18 mm na parede da pia (664 × 295 e 664 × 330) em vez do fundo recuado com reforços; prateleiras de 225 mm em vez de 280; caixas com minifix em vez de parafuso; porta esquerda do canto de 694 × 342, passando por trás da outra, sem puxador.
  "Tornar lista editável" apaga furos e componentes: não usar. Cada lote do navegador tem limite de 50 s.
- Com os balcões (24903047): R$ 7.823,23 somando os dois.

- 24903047, balcões com o montante: R$ 3.369,98 (material 2.008,40, serviço 1.361,58). 82 peças, 1 chapa frapê e 3 brancas.
- 24903079, aéreos e moldura (versão anterior): R$ 4.788,06 (material 2.436,35, serviço 2.351,71). 102 peças, 2 chapas frapê, 2 brancas de 18 e 1 de 6; 26 dobradiças, 187 minifix. Moldura feita com "Tampo avulso", que já vem com minifix nas pontas e fita só na frente. Porta do canto 270 (no modelo 321,5). Apoio da régua em frapê, e não branco.
- Soma: R$ 8.158,04, sem frete e embalagem.
- 24903163, os dois unidos (Meus serviços > Unir ou excluir; cria cópia e mantém os originais e as edições da lista): R$ 8.142,47. Mesmas chapas: 3 frapê, 5 brancas de 18, 1 de 6.
- 24903173, unidos sem a moldura decorativa (fica a da coluna do micro-ondas e as réguas): R$ 7.256,21, 171 peças, 2 chapas frapê. Antes de pedir assim, alargar o aéreo das gavetas em 18 mm: a lateral de 718 enchia o vão até o depurador.

## Preço por chapa de 18 mm, 2 faces, na Modullar (27/12/2026, preços da central de 12/11)

Lido na cópia de teste 24905460 (uma peça de 2600 × 1750, sem fita). Marcadas com * as que ela vende em fração. Código 101.18 = linha própria da central.
- Itapuã, Metallic Suede e Chumbo 338,10; Super White* 370,23; Cinza Cristal* 379,20; Floripa 381,38; Beige* 385,20; **Branco TX* 388,82**; Beton* 397,27; Gianduia Trama 407,86; Branco RUC 409,08; **Frapê* 409,34**; Carvalho Treviso 419,90; Nude 423,62; Sálvia e Cacao 429,60; Avellano* e Connect 433,27; Tabaco 438,00; Kashmir 440,52; Carvalho Natural 445,35; Areal 448,80; Cumaru 448,97; Cafelatte 456,75; Noce Naturale 462,00; Frassino Almendra 470,98; Linho 484,33; Tauari 484,32; Cinza Sagrado* 486,00; Areia Colors 488,80; Carvalho Mel 495,95; Cinza Urban 521,97; Pérola Urbana 528,32; Carvalho Malva 570,52.
- **Branco de 15 mm: 267,06**, 121,76 a menos que o de 18. São 5 chapas: até uns R$ 600, se as caixas passarem para 15 (exige refazer medidas, furos e cargas).

## Orçamento anterior 24899062 (Modullar, 26/12/2026)

R$ 3.359,22, não autorizado: material 2.005,04, serviço 1.354,18. 81 peças, 1 chapa frapê e 3 brancas, 6 corrediças, 14 dobradiças (2 retas sobram). Frete e embalagem fora. O site avisa que os preços são de 12/11/2026. Antes da divisória: R$ 3.323,26.
- Sem usinagem, por terem menos de 200 mm: nos temperos, base, duas travessas, contra frentes e contra fundos das bandejas e a frente. A base perde também o rasgo do fundo.
- Calço do vão: 51 mm no pedido, 69 no app. No Corte Cloud o fechamento fica por fora da caixa e o vão tem 52.
- Canto da geladeira: divisória de 664 × 513 no meio das portas, a 39,05 cm da lateral, e duas prateleiras (370 e 521). A primeira porta tem dobradiça curva na divisória e abre para o lado da geladeira. O módulo pronto não tem isso: vai com 0 prateleira, a "Porta direita" é removida da lista e entram Porta avulsa (395 × 694, lado Esquerda, Curva), Divisoria avulsa e duas Prateleira avulsa. A divisória vem sem furo; os furos da porta antiga ficam na lateral, por dentro.
- As 2 dobradiças curvas da porta avulsa não entram sozinhas: foram somadas na aba Componentes.
- Gerar as peças de novo apaga as edições da lista: chapa e fita frapê da lateral dos temperos, usinagem retirada e a porta removida.
- A prateleira do gaveteiro sai do tamanho do vão (776), sem os 2 mm.
- Pés: 23, com dois embaixo da divisória de cada balcão do fundo.
- Geladeira com 80 cm de fundo (estimativa do dono, com os ferros de trás), encostada na parede da direita: a frente fica a 205 cm da parede da pia. A folga da porta aberta não muda, porque depende da largura. O corredor entre ela e o balcão do canto tem uns 40 cm e o acesso ao canto piora: a primeira porta, de 187 a 227 cm, fica com só 18 cm livres e abre para o lado da entrada.

## Cargas dos balcões (26/12/2026)

`cargas_bancada.py`: placa de granito em L, inteira, com os recortes da cuba e do cooktop, sobre laterais, divisórias, montantes e travessas de MDF. Conferida com a fórmula de viga (1%). Limite adotado para o granito: 5 MPa, metade de uns 10. Estimados: recortes, espessura e resistência da pedra.
- Pés do gaveteiro: a divisória (44,7 cm da lateral) caía entre os pés e a base cedia uns 7 mm com 80 kg. Os do meio foram de 60,5 para 42,7.
- Pedra de 20 mm, 100 kg na borda: 8,0 MPa na frente do cooktop, 4,2 no canto da geladeira, 3,8 na frente da cuba, 3,5 nas gavetas, 0,9 na ponta da pia. Com 50 kg na frente do cooktop, 4,7. Com 25 mm, o pior é 5,2.
- Montante central do cooktop, 664 × 70 em frapê, a 83,9 cm da lateral, atrás do encontro das portas, com pé embaixo (24 pés no total). Tem 70 mm porque a prateleira vem até 48 cm. Baixa os 8,0 para 3,8 (carga ao lado dele, pedra de 20). Com ele e uma cantoneira no fundo, a prateleira de 774 apoia no meio e cede 0,3 mm com 15 kg. Balcões: 82 peças. Preço no orçamento 24903047.
- Prateleiras, dobrando a flecha pelo tempo: gaveteiro 774 com 15 kg, 4,9 mm (pelo limite de vão/200 são 10 kg); canto 521 com 30 kg, 2,5; canto 370 com 30 kg, 0,9; canto da pia 600 com 20 kg, 2,7.
- Não calculado: aéreos, arrancamento dos parafusos, corrediças e emenda da pedra.

## Tomadas e tubos existentes (27/12)

- `TOMADAS`: quatro, lidas no vídeo de 19/12 com o rejunte de régua (homografia, azulejo 32,3 × 55,7; no fundo o azulejo inteiro começa no canto da pia). Erro de uns 3 cm. As sugestões de tomada saíram, a pedido do dono.
- Três tubos abertos na parede do fundo, de uso desconhecido: 129 e 161,5 × 119, e 210 × 105,5. `PROIBIDOF` e `PROIBIDOG` são as faixas sem furo; o teste confere, e também o rejunte do fundo.
- Parafusos de parede mudados: depurador (112, 119, 176, 183), gavetas (93,2), ponta (264 e 275,5), geladeira (136,8). São furos da obra: o arquivo da central não mudou.
- Canaleta da tomada da direita sobe até 181 e cruza a moldura e a base do aéreo da ponta: encurtar ou fazer um dente.

## Cooktop à esquerda (27/12, opção `cook:'esq'`, sem orçamento)

- Balcão "Gavetas e cooktop" espelhado (`cookEsq`): cooktop de 74,7 a 129,7 cm, centrado no encontro das portas e no montante (102,2), a pedido do dono; o depurador vai de 62,2 a 142,2, no mesmo centro: fica pendurado na chapa de baixo, que é uma só, e pega 7,4 cm do aéreo do canto. Parafusos longe das laterais, em 67,8 a 71,4, gavetas à direita. Nos aéreos, o do depurador (81) encosta no canto e o das gavetas (37,4) na coluna, com a porta girando do outro lado.
- O armário do depurador passa a ter os mesmos 70 de altura e uma chapa de baixo só vai do canto à coluna: saem a lateral do depurador e a chapa em cima dele. 205 peças. Depurador a 61,7 do granito; a porta do canto passa por cima dele.
- `cook:'dir'` continua igual ao serviço 24904184. O teste roda as duas.
- Micro-ondas a 145 do chão nesta opção (`YN`), como na casa atual do dono: sai a prateleira do nicho e a chapa de baixo da coluna, e o armário dela cai de 56 para 45, na altura da base do aéreo da geladeira (190). Sobram 15 cm em cima do aparelho e 55,7 entre granito e nicho. 193 peças.
- Canaleta do micro-ondas: o piso do nicho tem 452 de L e para na travessa, que desce ao nível dele e tem 544 (6 cm a menos). O vão de 60 × 18 mm no canto direito de trás passa a canaleta de 20 × 10. Piso preso na travessa por 3 parafusos de 35, por trás, antes de subir.
- Tomadas a fazer (`m.obra.novas`, só em `esq`): depurador (147,5 × 156) e micro-ondas (243 × 181), com canaleta por fora do azulejo. Aprovadas pelo dono em 27/12.
- Portas alinhadas (pedido do dono): o aéreo do depurador tem 65,2 (meio em 102,2, igual ao balcão, cooktop e depurador), ganhou prateleira e perdeu a passagem do cabo; o das gavetas tem 53,2, com duas portas de 26 e limitador na da coluna. 195 peças de projeto, 205 com extras. Não parafusar o depurador em 67-72 nem 132-137 (laterais).

## Cargas com o cooktop à esquerda (27/12/2026)

`cargas_bancada.py esq` e `cargas_aereos.mjs` (este aceita `dir`). Contas à mão; nada foi ensaiado.
- Pedra de 20 mm, cuba e cooktop cheios, 100 kg andando pela borda da frente: 5,4 MPa no canto do recorte da cuba (lado da ponta), 3,8 no cooktop e no canto do L, 2,9 na geladeira, 2,7 nas gavetas, 1,0 na ponta. Limite adotado 5. Com 25 mm, o pior é 3,9. O montante central recebe até 73 kg; a divisória, 106.
- Buchas dos aéreos com 65 kg/m² por nível, portas abertas: a pior soma (tração e peso) é 11,7 kgf por bucha, no das gavetas. A fischer recomenda para a SX 10×50 uns 26 kgf em tijolo furado e 70 em maciço.
- Ancoragem: do parafuso 6×90 entram 65 mm na parede. Com azulejo e reboco de 30 mm sobram uns 35 no tijolo. Medir no primeiro furo; passando de 15 mm, usar bucha 10×80 e parafuso 6×120.
- Prateleiras dos aéreos (vão/200, flecha dobrada pelo tempo): 11 kg no canto, 12 na pia, 13 no depurador. O limite é a barriga, não a quebra. Piso do nicho com 16 kg: 1,3 mm.
- Aéreo do canto (`cargas_canto.py`, o L inteiro, minifix sem ajuda no giro): o ponto que mais desce é o bico de dentro. Prateleira com 19 kg no L todo chega a vão/200 (3,3 mm); tensão 0,7 MPa, longe dos 12. A cantoneira do fim do braço, do lado da parede, é puxada para cima (1,7 kg): parafusar na prateleira. Base com 40 kg: 3,1 mm sozinha, 1,8 com a chapa de moldura.
- Ripa da prateleira do canto (só `esq`, pedido do dono): 653,5 × 50 × 18 em pé, sob a borda da prateleira comprida, do reforço da emenda à lateral. 19 kg no L cedem 2,1 mm (eram 3,1) e 10 + 10 kg no bico, 2,4 (eram 5,1), sem contar a cola; vão/200 passa de 19 para 31 kg. Tira 5 cm da altura do vão de baixo nessa linha. 196 peças de projeto, 206 com extras. `dir` segue igual ao 24904184.
- Ripa da frente (`ripa()` em `movel`, só `esq`): 616 e 620 × 50 × 18 sob a borda da frente das prateleiras do depurador e da pia 2. 15 kg: de 3,3 para 2,1 mm; vão/200 passa de 12-13 para 22 kg (quem manda passa a ser a borda de trás). 198 peças de projeto, 208 com extras.

## Aéreos a 170 e depurador de 60 (27/12, só `esq`)

- `Y0.esq=170`, escolha do dono: base 168,2, topo 240. `HOOD.esq` = Suggar Slim 60 × 8,5 × 48, de 72,2 a 132,2: 159,7 do chão e 71,0 do vidro do cooktop. O manual pede de 70 a 85, então a folga é de 1 cm: conferir a altura do granito antes de furar.
- Não encurtar só o aéreo do depurador: ele avança 14 cm da frente e a porta do canto pararia em 102°.
- Coluna do micro-ondas segue com 45 de altura (base a 195, igual à da geladeira): 20 cm livres em cima do aparelho. Só as duas laterais de moldura da coluna mudaram, de 936 para 986. 208 peças.
- Tomada do depurador a 160 do chão, embaixo do armário.

## Revisão do JSON por outra IA (27/12, só `esq`)

- Procedia: divisória do gaveteiro sem parafuso (nunca teve, nem no 24904184). Agora 5 de 4,0×35, com furo: base a 10, 30 e 51 cm da parede, travessa dianteira a 48,5 e 52,5. Fundos das gavetas 1 mm menores nos dois sentidos; prateleiras dos aéreos 2 mm menores e as do canto 1.
- Não procedia: portas do canto da geladeira (as duas abrem para o lado da geladeira, dobradiça na divisória e no montante), portas do aéreo do canto (dobradiça nas pontas), minifix da moldura (a chapa do fundo começa a 3 mm da parede: 77 + 3 = 80), montantes da pia, folga da corrediça (o vão é 420, não 422: 13,5 por lado), furos da travessa do lado e das cantoneiras.
- A confirmar com a Modullar: altura visível do puxador perfil (34, mais 4 de fresta) e furação da corrediça.

## Canto de baixo aberto pelos dois lados (27/12, opção `bal:'L'`, só com `cook:'esq'`)

- Motivo (dono): a cuba e a prateleira embaixo dela tapavam o canto, que só abria pela porta da pia.
- O balcão do cooktop vai de 125 para 132 e encosta de frente no da pia (x = 55), sem a lateral desse lado. Saem fechamento do canto, réguas e calço do vão. Coluna da quina em L, com a quina para dentro como na cozinha atual do dono: faixa de 664 × 68 na pia e de 664 × 50 no cooktop, de frente, 5 cm à vista de cada lado; três 4,0×40 por dentro do canto. Três ripas de 50 em pé saem dela até o fundo: duas `Ripa do canto` (514 e 495), que juntas fazem uma viga de 36 × 50 embaixo da emenda das prateleiras, e a da prateleira da cuba (495). (Versões anteriores, em pé de topo, passavam 18 mm ou ficavam desiguais.)
- Portas: cooktop 448, pia 446, encontro em 102,15 (aéreos, cooktop e depurador não mudam). As duas do canto giram no montante central, com 155° ou 165°: agora são 8 dessas e 32 retas. Gavetas 5 cm mais estreitas (frente de 392,5).
- Prateleira do canto 512 × 512 encontra a do cooktop (912 × 443) em x = 55, em cima dessa viga. Uma ripa de 400 × 70 une as bases por baixo. As duas portas do canto não abrem juntas: partindo fechadas, batem já em 1° (0,5° no aéreo). Com uma aberta a 110° ou mais, a outra passa livre.
- Não há mais os 7 cm de folga no canto: esquadro das paredes passa a ser obrigatório.
- `cargas_bancada.py esq L`, 100 kg na borda da frente, cuba e cooktop cheios: pedra de 20 mm, 6,8 MPa na frente da cuba e 6,1 na do cooktop (eram 5,4 e 3,8); com 25 mm, 4,7 e 4,2. Limite adotado 5: usar 25 mm. Ripa de 50 em pé sob a travessa quase não ajuda (6,5).
- 199 peças de projeto, 209 com extras. Sem orçamento. `bal:'reto'` segue igual ao 24905139 com as mudanças seguintes e fica no Histórico.
- Parafusos à vista (pedido do dono): no canto, ripas e prateleiras vão com cantoneiras por baixo e por trás da coluna; a ripa do piso se prende por baixo só na base da pia; a lateral de fora dos temperos leva cavilha, cola e cinco cantoneiras (saem 5 parafusos passantes do arquivo); as ripas dos aéreos trocam 4 parafusos por cima por cola e 2 ou 3 cantoneiras. De 196 para 164 cabeças à vista; as que ficam são de parede, união entre caixas, moldura e frentes de gaveta. `dist/parafusos-vista.mjs` calcula; o app (botão Parafusos) e o 3D Builds pintam de rosa.
- Sem cola (pedido do dono, 27/12): cavilhas secas, só para alinhar. Lateral dos temperos com 7 cantoneiras; piso do nicho com 4 (o peso desce nas cavilhas e na travessa parafusada na parede); régua da parede presa no apoio com 3, na bancada; as duas tiras do sarrafo se apertam no próprio parafuso. A conta das ripas já não contava com a cola. Só a opção de moldura de 36 mm ainda pede cola.
- União dos aéreos pela cantoneira da prateleira (`pelaCant`, só `bal:'L'`): duas por divisa, 4,0×30 no lugar do 4,0×16, atravessa a lateral e entra 12 no vizinho. As cantoneiras dos dois lados ficam a 2 cm ou mais uma da outra. Some a união à vista (28 cabeças). Em cima e embaixo, régua e chapa da moldura já ligam as caixas. Régua de cima com uma fileira só: 11. À vista: 129. Ideia do dono, cantoneira que pega parede e vizinho com o mesmo furo: funciona, mas as divisas em x 134,8 e z 99,6 caem na faixa de canos e tomadas.
- Prateleiras parafusadas por fora (ideia do dono, só `bal:'L'`; substitui o `pelaCant`): dois 4,0×40 escareados por lateral, furo da central; vizinho, moldura ou parede escondem. No canto de cima, três 4,0×50 por trás dos reforços; nos balcões, também por trás do fundo. Cantoneiras de 84 para 39. Ficam com cantoneira: cuba (altura na obra), prateleira 2 do canto da geladeira na divisória (a 1 ocupa o outro lado, na mesma altura), meio da do cooktop, ripas e temperos. União dos aéreos volta a dois 4,0×30 por divisa, abaixo da prateleira. À vista: 145.
- Aba Ensaio (`ensaio.html`, feita em outra IA) reconstrói a cozinha pelo JSON. Achou `Prateleira do canto` com C e L trocados (513 × 512,3 em vez de 512,3 × 513), que os testes daqui não viam; `teste_conjunto.mjs` agora compara C × L com a caixa e `teste_ensaio.mjs` roda a análise dela. Ao mudar o modelo, subir o `?v=` também em `ensaio.mjs` e `montagem-fisica.mjs`.
- Tolerância ao esquadro, parede da pia fechando, móveis deslocados e conjunto da geladeira parado: livre até 12 mm; com 13 o apoio da régua da parede (18 dos 30 mm) invade; com 20 o aéreo da ponta também esbarra na 2ª tira do sarrafo da geladeira. Regra: até 10 mm na obra, acima disso mudar o modelo antes do corte. Porta do canto aberta a partir de 92 / 92,5 (balcões) e 88 / 98 (aéreo) deixa a outra livre.
- Sobra para aparar na parede (`p.aparar`, só `bal:'L'` e moldura de 18): +15 mm atrás das 5 laterais da moldura e na ponta da régua e da chapa da ponta; fechamento do canto de 190 para 200. O corte é no lado sem fita e a caixa do desenho fica na medida final. Folga de portas (escolha do dono, só `bal:'L'`): 3 mm em todas, inclusive entre móveis vizinhos (1,5 de cada) e entre gavetas, 3 em cima nos aéreos e 5 até a pedra. Referências da internet: 2 a 3 mm.
- Botão "Cortar em casa" no 3D (`ver.aparar`, `paraCortar` em `conjunto.mjs`): pinta de laranja as peças com `p.aparar` e a da janela do esgoto, com o lado do corte em vermelho e número igual ao da lista. O resto fica transparente.
- Laterais da moldura voltam à medida exata (pedido do dono, 27/12): os 15 mm atrás delas eram só para acompanhar parede torta, e um filete de silicone resolve. Para aparar ficam 4 peças, todas na largura: fechamento do canto, régua da parede, régua de cima e chapa de baixo da ponta (as três últimas no mesmo vão, junto à parede da geladeira), mais a janela do esgoto.
- Cuba definida (28/12): 56 × 34 × 17, de embutir por baixo; pedra com 58 de fundo, como já estava. Centro a 95,5 do canto e 25,5 da parede da pia: boca de 8,5 a 42,5, aba estimada de 59 × 37 (7 a 44), a 1 cm do montante central e 2 da travessa da frente. Nenhuma peça de MDF muda. `cargas_bancada.py` com o recorte novo, 100 kg na frente da cuba: pior ponto com a carga de 110 a 140 cm do canto (antes só se testava 100 a 130): 7,1 MPa com 20 mm e 4,8 com 25, limite 5. Continua 25 mm.
- Pedra de 20 mm (28/12, o dono assume o risco): topo a 87 do chão. Uso normal 1,2 MPa; 100 kg sentado na frente da cuba 7,1 e do cooktop 6,0, acima do limite de 5. Regra: ninguém senta nem sobe. Opção na pedra: barra de inox em canal por baixo. Nenhum MDF muda.
- 3 mm atrás das 5 laterais e das 4 chapas de baixo da moldura (`AT`, só `bal:'L'` com moldura de 18): frente rente às portas, fresta no fundo com silicone. Profundidade 337 e 467. A travessa do nicho continua encostada na parede, porque é parafusada nela.
- Os 3 mm atrás da moldura foram desfeitos no mesmo dia (dono): dá para lixar o que sobra, não para aumentar o que falta. Laterais e chapas de baixo de volta a 340 e 470. O 3D tem a aba "Parede torta" (prumo e canto) para simular o erro.
- Régua de cima da ponta com 34 de fundo em vez de 12: fecha por cima o vão de 3 cm até a parede da geladeira, onde coisa caída não sairia mais (dono, 29/12). Ela e a chapa de baixo vêm com 370 de comprimento, para cobrir os mesmos 70 mm da régua da parede.
- Vão da ponta (dono, 29/12): em cima e embaixo, réguas soltas de 340 × 70 como a da frente, cada uma com apoio de 250 × 60 parafusado por dentro do aéreo da ponta (2 de 4,0×30). A de baixo leva 2 cantoneiras no apoio e 1 que a une à da frente; sobem juntas em L. A de cima leva 2 de 4,0×30 por cima e sai, para limpar o vão. Régua e chapa da ponta voltam à medida exata, 300. Substitui a tampa de 370 × 340.
- Dobradiças conferidas com fichas de fabricantes (29/12): caneco 35 a K = 4 mm da borda, 12,5 de fundo; calço a 37 da frente e 32 entre furos, centrado na altura do caneco. Serve às de 165° comuns no Brasil (K 3 a 6, caneco 11,3 a 12,3). Blum pede 13 de fundo. As 8 do canto são RETAS (recobrimento 15,3 a 16,5), calço 2 ou 3. De 110°: 28 retas e 4 curvas (porta do cooktop na divisória, 7,5; porta do meio do canto da geladeira, 6,8).
- Dobradiças conferidas no Corte Cloud (Modullar, 29/12): o "Aéreo L 2 portas" (teste 24903303, R$ 1.010,83) e o "Balcão L 2 portas" (teste 24930544, R$ 896,29, 900 × 700 × 900) puxam sozinhos 4 "Dobradica 35 Mm Reta Slow Clip 165º" cada, sem opção de ângulo no módulo. É a única de 165° do catálogo; não há curva de 165°. Porta com 2 canecos e lateral com calço a ~37 e 32 entre furos. No desenho do site o caneco do módulo mede 22,3 da borda (± 1), contra 21,45 do nosso. Não entra sozinha quando se carrega o arquivo: somar em Componentes.
- **Erro no 24916823 (28/12, R$ 7.450,35, feito em outra conversa):** tem 8 retas de 165° (certo) e 32 retas de 110°, sem curva. O certo é 28 retas e 4 "Curva Slow Slide On 110º". Nada disso autorizado. O 24916863 (com a cômoda, R$ 9.217,07) tem o mesmo erro.
- Coluna no canto dos aéreos (dono, 29/12, pela foto de um móvel dele; só `bal:'L'`): duas faixas frapê atrás do encontro das portas, `Coluna do canto` 664 × 58 e `Coluna do canto y` 664 × 40, 4 cm à vista de cada lado. Entre si três 4,0×40 por dentro; 4,0×40 pelo tampo e pela base (3 + 3, cobertos pela régua de cima e pela chapa de baixo); no meio, dois 4,0×30 por trás da ripa da prateleira. Prateleiras de 280 para 275 de fundo. Vãos livres: 31,8 e 29 cm. Sem furo da central: peça com menos de 70 mm não é usinada, regra que agora vale também para as `Coluna da quina` dos balcões (68 e 50), que saíam com furo e seriam recusadas. Próximo serviço: 210 linhas.

## Andar pela cozinha (29/12/2026)

- Botão Andar, `dist/andar.mjs`: câmera em perspectiva a 1,65 m, giroscópio (o iPhone pede permissão no toque), bolinha para andar, setas de altura, toque abre porta e gaveta. No Mac: arrastar, WASD, Q e E. Os olhos não atravessam nada fechado (raio de 7 cm).
- "Ver no meu espaço": AR Quick Look do iPhone, tamanho travado em 1:1, com `dist/assets/cozinha-fechada.usdz` e `cozinha-aberta.usdz`. São arquivos fixos do modelo atual: **mudou peça, rode `ra.mjs`** e suba o `?v=` dos links em `conjunto.mjs`. `teste_andar.mjs` acusa arquivo velho.
- O Safari do iPhone não tem WebXR, por isso são dois modos. Geladeira e paredes não entram na realidade aumentada.
