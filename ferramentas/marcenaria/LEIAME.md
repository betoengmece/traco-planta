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

Abre com `?conjunto=1`. Junta os balcões do serviço 24891055 (`raiox12.mjs`) com aéreos e moldura (tamponamento) de projeto nosso. `node ferramentas/marcenaria/teste_conjunto.mjs` confere medidas, colisões e o par de cada furo.
- Aéreos: 18 mm, fundo 6 em rasgo, 32 de profundidade (45 na coluna do micro-ondas e na geladeira). Portas 2 mm à frente da caixa; a moldura avança 20 mm e fica rente.
- Suposições a medir: teto 250, geladeira 180, depurador 80 × 14, micro-ondas 52 × 30.
- O arquivo JSON leva só aéreos e moldura; ainda não foi carregado no Corte Cloud.
