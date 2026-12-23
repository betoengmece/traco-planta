#!/usr/bin/env python3
"""Compara o que modulos.py gera com o que foi lido nos balcões originais do Corte Cloud."""
import json, os
from modulos import balcao, gaveta, gaveteiro, canto
MED = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'medidas_originais.json')))
TOL = 1.0       # mm, posição (a leitura do desenho tem erro de uns 0,8 mm)
TOL_PROF = 2.2  # mm, só ao longo dos furos de topo: a mancha encosta na borda da peça e o centro sai menos exato

# 1) lista de peças (medidas e fitas lidas na tela)
LISTA_900 = [('Lateral direita', 700, 550, 'C1 L1 L2'), ('Lateral esquerda', 700, 550, 'C1 L1 L2'), ('Base', 870, 550, 'C1'),
  ('Travessa dianteira', 870, 90, 'C1'), ('Travessa traseira v', 870, 100, 'C1 C2'), ('Fundo', 612.5, 885, ''), ('Rodapé', 870, 80, 'C1'),
  ('Rodapé', 870, 80, 'C1'), ('Travessa rodapé', 460, 80, 'C1'), ('Prateleira conjunto prateleiras', 870, 449.3, 'C1'),
  ('Porta direita', 579, 445.5, 'C1 C2 L1'), ('Porta esquerda', 579, 445.5, 'C1 C2 L2')]
LISTA_1000 = [('Lateral direita', 700, 550, 'C1 L1 L2'), ('Lateral esquerda', 700, 550, 'C1 L1 L2'), ('Base', 970, 550, 'C1'),
  ('Travessa dianteira', 970, 90, 'C1'), ('Travessa traseira v', 970, 100, 'C1 C2'), ('Fundo', 692.5, 985, ''),
  ('Prateleira conjunto prateleiras', 970, 449.3, 'C1'), ('Porta direita', 659, 495.5, 'C1 C2 L1'), ('Porta esquerda', 659, 495.5, 'C1 C2 L2')]
LISTA_GAV = [('Lateral direita gaveta 1', 434.3, 100, 'C1'), ('Lateral esquerda gaveta 1', 434.3, 100, 'C1'), ('Contra frente gaveta 1', 863, 100, 'C1'),
  ('Contra fundo gaveta 1', 863, 100, 'C1'), ('Fundo gaveta 1', 878, 419.3, '')]
LISTA_500 = [('Lateral direita', 700, 550, 'C1 L1 L2'), ('Lateral esquerda', 700, 550, 'C1 L1 L2'), ('Base', 470, 550, 'C1'),
  ('Travessa dianteira', 470, 90, 'C1'), ('Travessa traseira v', 470, 100, 'C1 C2'), ('Fundo', 612.5, 485, ''), ('Rodapé', 470, 80, 'C1'), ('Rodapé', 470, 80, 'C1')]
for i in '123':
    LISTA_500 += [('Lateral direita gaveta ' + i, 504.3, 166.67, 'C1'), ('Lateral esquerda gaveta ' + i, 504.3, 166.67, 'C1'), ('Contra frente gaveta ' + i, 413, 161.67, 'C1'),
      ('Contra fundo gaveta ' + i, 413, 161.67, 'C1'), ('Fundo gaveta ' + i, 428, 489.3, ''), ('Frente gaveta ' + i, 202.67, 494, 'C1 C2 L1 L2')]
LISTA_L = [('Lateral direita', 700, 350, 'C1 L1 L2'), ('Lateral esquerda', 700, 350, 'C1 L1 L2'), ('Base', 885, 350, 'C1'), ('Base y', 435, 350, 'C1'),
  ('Fundo reforçado y', 685, 319.3, ''), ('Fundo reforçado emenda y', 685, 435, ''), ('Fundo', 692.5, 892.5, ''), ('Travessa dianteira', 870, 90, 'C1'),
  ('Travessa traseira v', 885, 100, 'C1 C2'), ('Travessa dianteira y', 435, 90, 'C1'), ('Porta direita', 659, 528.99, 'C1 C2 L1'), ('Porta esquerda', 659, 444, 'C1 C2 L2'),
  ('Prateleira', 870, 249.3, 'C1'), ('Prateleira y', 505, 265, 'C1')]
m9, m10 = balcao(900, rodape=80, fix='cavilha'), balcao(1000, fix='cavilha')
mL = canto(900, 800, 700, 350, portas='original')
m5 = gaveteiro(500, rodape=80, gavetas=3, puxador='comum')     # parafuso, 3 gavetas iguais
g, _ = gaveta(970, 434.3, 100, 1, recuo_lado=38.5, fundo=6.0, fix='cavilha', rebaixo=0)     # a original é gaveta interna, com espaçador
ok = True
for nome, ps, ref in (('900 com rodapé', m9.pecas, LISTA_900), ('1000 sem rodapé', m10.pecas, LISTA_1000), ('gaveta', g, LISTA_GAV), ('500 com 3 gavetas', m5.pecas, LISTA_500), ('canto', mL.pecas, LISTA_L)):
    a = sorted((p.funcao, p.C, p.L, p.fita) for p in ps); b = sorted(ref)
    igual = [x[0] for x in a] == [x[0] for x in b] and all(abs(x[1]-y[1]) < .06 and abs(x[2]-y[2]) < .06 and x[3] == y[3] for x, y in zip(a, b))
    ok &= igual; print(f'lista {nome}: {len(a)} peças', 'IGUAL' if igual else 'DIFERENTE')
f = sum(m9.fita_m().values()); a = sum(m9.area_m2().values())
print(f'fita {f:.2f} m (original 13,36)  área {a:.2f} m² (original 3,04)'); ok &= abs(f-13.36) < .01 and abs(a-3.04) < .01

f5 = sum(m5.fita_m().values()); print(f'fita do gaveteiro {f5:.2f} m (original 16,1)'); ok &= abs(f5-16.1) < .06
fL = sum(mL.fita_m().values()); print(f'fita do canto {fL:.2f} m (original 12,18)'); ok &= abs(fL-12.18) < .01
ok &= mL.ferragens['cantoneira 2 furos'] == 6 and mL.ferragens['dobradiça 35 reta 165°'] == 4      # iguais ao orçamento
# 2) furos
P = lambda m, n, i=0: [p for p in m if p.funcao == n][i]
PARES = {'lateral_direita': P(m9.pecas, 'Lateral direita'), 'lateral_esquerda': P(m9.pecas, 'Lateral esquerda'), 'base': P(m9.pecas, 'Base'),
  'trav_diant': P(m9.pecas, 'Travessa dianteira'), 'trav_tras': P(m9.pecas, 'Travessa traseira v'), 'rodape7': P(m9.pecas, 'Rodapé'),
  'trav_rodape': P(m9.pecas, 'Travessa rodapé'), 'prateleira': P(m9.pecas, 'Prateleira conjunto prateleiras'),
  'porta_dir': P(m9.pecas, 'Porta direita'), 'porta_esq': P(m9.pecas, 'Porta esquerda'),
  '4_lat_dir': P(m10.pecas, 'Lateral direita'), '4_lat_esq': P(m10.pecas, 'Lateral esquerda'), '4_base': P(m10.pecas, 'Base'),
  '4_prat': P(m10.pecas, 'Prateleira conjunto prateleiras'), '4_dir_porta': P(m10.pecas, 'Porta direita'), '4_esq_porta': P(m10.pecas, 'Porta esquerda'),
  'gav_lat_dir': g[0], 'gav_lat_esq': g[1], 'gav_cfrente': g[2], 'gav_cfundo': g[3],
  '5_lateral_direita': P(m5.pecas, 'Lateral direita'), '5_lateral_esquerda': P(m5.pecas, 'Lateral esquerda'), '5_base': P(m5.pecas, 'Base'),
  '5_trav_diant': P(m5.pecas, 'Travessa dianteira'), '5_trav_tras': P(m5.pecas, 'Travessa traseira v'), '5_rodape': P(m5.pecas, 'Rodapé'),
  '5_lat_dir_gaveta': P(m5.pecas, 'Lateral direita gaveta 1'), '5_lat_esq_gaveta': P(m5.pecas, 'Lateral esquerda gaveta 2'),
  '5_contra_frente': P(m5.pecas, 'Contra frente gaveta 1'), '5_contra_fundo': P(m5.pecas, 'Contra fundo gaveta 3'), '5_frente': P(m5.pecas, 'Frente gaveta 1'),
  '6_lat_dir': P(mL.pecas, 'Lateral direita'), '6_lat_esq': P(mL.pecas, 'Lateral esquerda'), '6_base': P(mL.pecas, 'Base'), '6_base_y': P(mL.pecas, 'Base y'), '6_fundo_y': P(mL.pecas, 'Fundo reforçado y'), '6_emenda': P(mL.pecas, 'Fundo reforçado emenda y'), '6_trav': P(mL.pecas, 'Travessa dianteira'), '6_trav_tras': P(mL.pecas, 'Travessa traseira v'), '6_trav_y': P(mL.pecas, 'Travessa dianteira y'), '6_porta_dir': P(mL.pecas, 'Porta direita'), '6_porta_esq': P(mL.pecas, 'Porta esquerda'), '6_prat': P(mL.pecas, 'Prateleira'), '6_prat_y': P(mL.pecas, 'Prateleira y')}
tot = 0; pior = 0
for k, p in PARES.items():
    # no desenho, haste + tambor do minifix aparecem como uma mancha só; o rasgo também é uma mancha
    ger = []
    for q in p.furos:
        if q['tipo'] == 'minifix haste': continue
        x, y = q['x'], q['y']
        if q['tipo'] == 'minifix tambor': y = 15.9 if y < p.C/2 else p.C - 15.9
        elif q['face'] in ('L1', 'L2'): y = q['prof'] / 2 if q['face'] == 'L2' else p.C - q['prof'] / 2
        elif q['face'] == 'C2': x = p.L - q['prof'] / 2
        elif q['face'] == 'C1': x = q['prof'] / 2
        topo = 'x' if q['face'] in ('C1', 'C2') else 'y' if q['face'] in ('L1', 'L2') or q['tipo'] == 'minifix tambor' else ''
        ger.append((x, y, topo))
    ger += [(x0 + lg/2, p.C/2, '') for x0, lg, _ in p.rasgos]
    med = [(h[0], h[1]) for h in MED[k]['furos']]
    difs, profs = [], []
    for x, y in med:
        a, b, t = min(ger, key=lambda h: abs(h[0]-x) + abs(h[1]-y))
        difs.append(abs(b-y) if t == 'x' else abs(a-x) if t == 'y' else max(abs(a-x), abs(b-y)))
        if t: profs.append(abs(a-x) if t == 'x' else abs(b-y))
    bom = len(ger) == len(med) and max(difs) <= TOL and max(profs, default=0) <= TOL_PROF
    ok &= bom; tot += len(med); pior = max(pior, *difs)
    print(f'{k:17s} original {len(med):2d}  gerado {len(ger):2d}  maior diferença {max(difs):.1f} mm' + (f' (ao longo do topo {max(profs):.1f})' if profs else ''), '' if bom else '  <<<')
# 3) o JSON, lido de volta pelas regras da documentação, tem de dar os mesmos furos
from modulos import usinagem
for p in m9.pecas + m10.pecas + g + m5.pecas + mL.pecas + canto().pecas:
    u = usinagem(p)
    if u is None: ok &= not p.furos; continue
    pos = lambda q: (q['y'] if q['corner'] in (0, 1) else p.L - q['y'], q['x'] if q['corner'] in (0, 3) else p.C - q['x'])
    volta = sorted((round(a, 1), round(b, 1), q['diameter']) for q in u['horizontalDrills'] + u['verticalDrills'] for a, b in [pos(q)])
    ida = sorted((q['x'], round(q['y'], 1), q['d']) for q in p.furos)
    ok &= volta == ida and all(q['x' if q['direction'] == 'XP' else 'y'] == 0 for q in u['horizontalDrills'])
    if volta != ida: print('JSON diferente:', p.funcao)
    if p.rasgos: ok &= abs(p.L - u['furrowMachining']['distance'] - u['furrowMachining']['width'] - p.rasgos[0][0]) < .06
print('JSON conferido')
print(f'{tot} marcas conferidas em {len(PARES)} peças, pior diferença {pior:.1f} mm ->', 'TUDO CERTO' if ok else 'HÁ DIFERENÇAS')
raise SystemExit(not ok)
