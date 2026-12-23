#!/usr/bin/env python3
"""Gerador de módulos de marcenaria no padrão do Corte Cloud (Hellomob).

Regras tiradas por engenharia reversa de balcões prontos do Corte Cloud
(ver LEIAME.md). Medidas em mm.

Coordenadas dos furos, iguais às do desenho do Corte Cloud:
  x = distância da borda C1 (nas laterais, base e prateleira: C1 = frente)
  y = distância da borda L2 (em cima no desenho)
Faces: 'int' = face desenhada, 'ext' = face de trás,
       'C1','C2','L1','L2' = furo no topo da chapa, daquela borda.

Uso:
  python3 modulos.py balcao --largura 900 --rodape 80
  python3 modulos.py gaveteiro --largura 450 --gavetas 3
  --json arq  arquivo do Corte Cloud COM a furação (Importar peças > Carregar arquivo Cortecloud)
  --csv arq   furação em planilha     --svg arq  desenhos     --colar  lista sem furação, com TAB
"""
import argparse, csv, json, sys
from collections import Counter, OrderedDict
from dataclasses import dataclass, field

E = 15.0            # espessura da caixa
FOLGA = 3.0         # folga entre frentes e nas bordas
VAO_PERFIL = 38.0   # vão em cima da porta quando o puxador é perfil
RASGO_FOLGA = 0.7   # rasgo do fundo = espessura + 0,7
RASGO_PROF = 7.5
LARG_TRAV_ROD = 600.0   # travessa do rodapé só acima disso (visto: 500 sem, 900 com)
M = 37.0            # margem padrão (linha dos 37)
CAV_TOPO, CAV_FACE = 20.0, 11.0      # cavilha 8x30: 20 no topo, 11 na face
PAR_D, PAR_TOPO = 3, 15.0               # parafuso 4,0x35: guia de 15 no topo, furo passante na face
TAMBOR = 24.0                        # centro do tambor do minifix até a borda
r1 = lambda v: round(v + 1e-9, 1)
r2 = lambda v: round(v + 1e-9, 2)
num = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')


@dataclass
class Peca:
    funcao: str
    C: float
    L: float
    fita: str = ''            # ex.: 'C1 L1 L2'
    mat: str = 'caixa'        # caixa | frente | fundo
    esp: float = E
    q: int = 1
    furos: list = field(default_factory=list)
    rasgos: list = field(default_factory=list)   # x0, largura, prof.
    obs: str = ''

    def furo(s, x, y, d, prof, tipo, face='int', certo=True):
        s.furos.append(dict(x=r1(x), y=r1(y), d=d, prof=prof, tipo=tipo, face=face, medido=certo))

    # ligações -------------------------------------------------------
    def topo(s, pos, tipo):
        """Mesma furação nas duas pontas (L2 e L1), na posição x = pos."""
        for face, y in (('L2', 0), ('L1', s.C)):
            if tipo == 'parafuso':
                s.furo(pos, y, PAR_D, PAR_TOPO, 'parafuso topo', face)
            elif tipo == 'cavilha':
                s.furo(pos, y, 8, CAV_TOPO, 'cavilha', face)
            else:
                s.furo(pos, y, 8, TAMBOR, 'minifix haste', face)
                s.furo(pos, TAMBOR if y == 0 else s.C - TAMBOR, 15, 12.5, 'minifix tambor')

    def face(s, x, y, tipo, face='int'):
        if tipo == 'parafuso': s.furo(x, y, PAR_D, s.esp, 'parafuso passante', face)
        elif tipo == 'cavilha': s.furo(x, y, 8, CAV_FACE, 'cavilha', face)
        else: s.furo(x, y, 5, 11, 'minifix pino', face)


@dataclass
class Modulo:
    nome: str
    pecas: list
    ferragens: Counter
    avisos: list = field(default_factory=list)

    def __post_init__(s):
        for p in s.pecas:      # puxador: metros de perfil ou número de alças
            if p.funcao.startswith(('Porta ', 'Frente gaveta')):
                if len(p.fita.split()) == 3: s.ferragens['puxador perfil 15-35, metros'] = r2(s.ferragens['puxador perfil 15-35, metros'] + p.L / 1000)
                else: s.ferragens['puxador alça 128'] += 1

    def fita_m(s):
        t = Counter()
        for p in s.pecas:
            for b in p.fita.split(): t[p.mat] += p.q * (p.C if b[0] == 'C' else p.L) / 1000
        return t

    def area_m2(s):
        t = Counter()
        for p in s.pecas: t[(p.mat, p.esp)] += p.q * p.C * p.L / 1e6
        return t


def _lateral(H, D, lado, fundo):
    """Direita: L2 = cima. Esquerda: L2 = baixo (peça espelhada)."""
    p = Peca('Lateral ' + lado, H, D, 'C1 L1 L2')
    if fundo: p.rasgos.append((r1(D - E - fundo - RASGO_FOLGA), fundo + RASGO_FOLGA, RASGO_PROF))
    p.alt = (lambda h: H - h) if lado == 'direita' else (lambda h: h)   # altura do chão -> y
    return p


def _caixa(W, H, D, rodape, fundo, fix):
    """Laterais, base, travessas, fundo e rodapé. Devolve (peças, d, e, ferragens, A, h0)."""
    I = W - 2 * E
    A = D - E - fundo - RASGO_FOLGA if fundo else D      # onde começa o rasgo do fundo
    d, e = _lateral(H, D, 'direita', fundo), _lateral(H, D, 'esquerda', fundo)
    fer, PAR = Counter(), fix == 'parafuso'
    # base: 3 pares minifix + cavilha, ou 3 parafusos
    base = Peca('Base', I, D, 'C1')
    if fundo: base.rasgos.append((r1(A), fundo + RASGO_FOLGA, RASGO_PROF))
    meio = (M + A - M) / 2
    for x, t in ((M, 'parafuso'), (meio, 'parafuso'), (A - M, 'parafuso')) if PAR else (
                 (M, 'minifix'), (M + 20, 'cavilha'), (meio - 10, 'minifix'), (meio + 10, 'cavilha'),
                 (A - M - 20, 'cavilha'), (A - M, 'minifix')):
        base.topo(x, t)
        for l in (d, e): l.face(x, l.alt(rodape + E / 2), t)
    # travessa da frente (deitada) e de trás (em pé)
    td = Peca('Travessa dianteira', I, 90, 'C1')
    for x, t in ((22, 'parafuso'), (68, 'parafuso')) if PAR else ((22, 'minifix'), (68, 'cavilha')):
        td.topo(x, t)
        for l in (d, e): l.face(x, l.alt(H - E / 2), t)
    tt = Peca('Travessa traseira v', I, 100, 'C1 C2')
    for x, t in ((22, 'parafuso'), (78, 'parafuso')) if PAR else ((22, 'cavilha'), (50, 'minifix'), (78, 'cavilha')):
        tt.topo(x, t)
        for l in (d, e): l.face(D - E / 2, l.alt(H - x), t)
    if PAR: fer['parafuso 4,0x35'] += 14
    else: fer['minifix 15 + pino'] += 10; fer['cavilha 8x30'] += 12
    ps = [d, e, base, td, tt]
    if fundo:
        ps.append(Peca('Fundo', H - rodape - RASGO_PROF, I + 2 * RASGO_PROF, '', 'fundo' if fundo != E else 'caixa', fundo))
    if rodape:
        xf, xt = 20.0, D - 55.0          # faces da frente dos dois rodapés
        T, t = xt - xf - E, 'parafuso' if PAR else 'cavilha'
        meio_rod = W > LARG_TRAV_ROD     # o balcão de 500 veio sem a travessa do meio; o de 900 veio com ela
        for x0 in (xf, xt):
            rp = Peca('Rodapé', I, rodape, 'C1')
            for x in (22, rodape - 22):
                rp.topo(x, t)
                if meio_rod: rp.face(x, I / 2, t, 'int' if x0 == xf else 'ext')
                for l in (d, e): l.face(x0 + E / 2, l.alt(x), t)
            ps.append(rp)
        if meio_rod:
            tr = Peca('Travessa rodapé', T, rodape, 'C1')
            for x in (22, rodape - 22): tr.topo(x, t)
            for xb in (93.0, A - 92.0):      # entram por baixo da base
                if PAR: tr.furo(rodape, xb - xf - E, PAR_D, PAR_TOPO, 'parafuso topo', 'C2')
                else: tr.furo(rodape, xb - xf - E, 8, CAV_TOPO, 'cavilha', 'C2')
                base.face(xb, I / 2, t, 'ext')
            ps.append(tr)
        fer['parafuso 4,0x35' if PAR else 'cavilha 8x30'] += 14 if meio_rod else 8
    return ps, d, e, base, fer, A


def _prateleira(W, D, A, h_centro, d, e, fer):
    I = W - 2 * E
    P = r1(A - 70)
    p = Peca('Prateleira conjunto prateleiras', I, P, 'C1')
    # cantoneira de 2 furos; o lado esquerdo fica 10 mm deslocado para não encontrar o do vizinho
    for x, y in ((M, 8), (P - M - 10, 8), (M + 10, I - 8), (P - M, I - 8)): p.furo(x, y, 3, 10, 'cantoneira')
    for l, xs in ((d, (M + 80, A - M)), (e, (M + 70, A - M - 10))):
        for x in xs: l.furo(x, l.alt(h_centro - 15), 3, 10, 'cantoneira')
    fer['cantoneira 2 furos'] += 4
    fer['parafuso 4,0x16'] += 8
    return p


def _porta(h, w, lado, chao, lat, topo_livre, fer, nome, desloca=True, dob='dobradiça 35 reta'):
    """Dobradiça 35 reta. Porta esquerda sobe 10 mm para as calços não se encontrarem."""
    p = Peca(nome, h, w, 'C1 C2' + (' L1' if lado == 'direita' else ' L2') if topo_livre else 'C1 C2 L1 L2', 'frente')
    de_cima = (100, h - 100) if lado == 'direita' or not desloca else (90, h - 110)
    for t in de_cima:
        p.furo(w - 21.5, t if lado == 'direita' else h - t, 35, 12.5, 'dobradiça 35')
        centro = chao + h - t
        for k in (16, -16): lat.furo(M, lat.alt(centro + k), 3, 10, 'calço dobradiça')
    fer[dob] += 2
    fer['parafuso 4,0x16'] += 8
    return p


def balcao(W, H=700, D=550, rodape=0, portas=2, prateleiras=1, fundo=15.0, puxador='perfil', fix='parafuso', nome=None):
    ps, d, e, base, fer, A = _caixa(W, H, D, rodape, fundo, fix)
    av = []
    if prateleiras > 1: raise ValueError('só há modelo medido com 0 ou 1 prateleira')
    if prateleiras: ps.append(_prateleira(W, D, A, (rodape + H) / 2, d, e, fer))
    topo = VAO_PERFIL if puxador == 'perfil' else FOLGA
    h = H - rodape - topo - FOLGA
    if portas == 2:
        w = (W - 3 * FOLGA) / 2
        ps += [_porta(h, w, 'direita', rodape + FOLGA, d, puxador == 'perfil', fer, 'Porta direita'),
               _porta(h, w, 'esquerda', rodape + FOLGA, e, puxador == 'perfil', fer, 'Porta esquerda')]
    elif portas == 1:
        ps.append(_porta(h, W - 2 * FOLGA, 'direita', rodape + FOLGA, d, puxador == 'perfil', fer, 'Porta direita'))
        av.append('Porta única: medida deduzida (mesma folga de 3 mm), não vista no original.')
    if fundo not in (0, 15.0): av.append('Fundo de %s mm: rasgo deduzido da regra "espessura + 0,7", já vista no fundo de gaveta.' % num(fundo))
    return Modulo(nome or f'Balcão {num(W)}' + (' com rodapé' if rodape else ''), ps, fer, av)


REGUA = 37.0      # régua fixa visível de cada lado do canto, para uma porta não travar a outra


def canto(W=900, P=800, H=700, D=350, prateleiras=1, puxador='perfil', portas='livres', nome=None):
    """Balcão em L, como o "Balcão L 2 portas". W = parede do fundo, P = parede do lado, D = profundidade dos dois braços.
    portas: 'original' (a esquerda só abre depois da direita) ou 'livres' (régua fixa no canto, cada uma abre sozinha)."""
    PF = 15.0; A = D - E - PF - RASGO_FOLGA; Y = D - E; av = []; fer = Counter()   # A: até o rasgo; Y: até o fundo do braço y
    larg = lambda v: v - D - E - (REGUA if portas == 'livres' else 0) - 2 * FOLGA
    if min(larg(W), P - D - 2 * FOLGA if portas != 'livres' else larg(P)) < 150: raise ValueError('sobra pouco espaço para as portas')
    S, K = 'parafuso', 'cavilha'
    d, e = _lateral(H, D, 'direita', PF), _lateral(H, D, 'esquerda', 0)
    base, by = Peca('Base', W - E, D, 'C1'), Peca('Base y', P - D - E, D, 'C1')
    fy, em = Peca('Fundo reforçado y', H - E, r1(A)), Peca('Fundo reforçado emenda y', H - E, P - D - E)
    base.rasgos.append((r1(A), PF + RASGO_FOLGA, RASGO_PROF))
    td, tt, ty = Peca('Travessa dianteira', W - 2 * E, 90, 'C1'), Peca('Travessa traseira v', W - E, 100, 'C1 C2'), Peca('Travessa dianteira y', P - D - E, 90, 'C1')
    fundo = Peca('Fundo', H - RASGO_PROF, W - RASGO_PROF)
    juntas = lambda v: [(M, S), (M + 20, K)] + ([(v / 2 - 10, S), (v / 2 + 10, K)] if v >= 400 else []) + [(v - M - 20, K), (v - M, S)]
    def ponta(p, x, t, face):        # furo no topo de uma ponta só
        p.furo(x, 0 if face == 'L2' else p.C, PAR_D if t == S else 8, PAR_TOPO if t == S else CAV_TOPO, 'parafuso topo' if t == S else K, face)
    for x, t in juntas(A):
        ponta(base, x, t, 'L2'); d.face(x, d.alt(E / 2), t)
        ponta(fy, x, t, 'L2'); base.face(x, base.C - E / 2, t)
    for x, t in juntas(Y):
        ponta(by, x, t, 'L1'); e.face(x, e.alt(E / 2), t)
    for x in (M, Y - M):             # base y encosta na borda da frente da base
        ponta(by, x, K, 'L2'); base.furo(0, W - D - E + x, 8, CAV_FACE, K, 'C1')
    for y in (M, em.C / 2, em.C - M):
        fy.furo(0, y, 8, CAV_TOPO, K, 'C1'); em.furo(em.L, y, 8, CAV_FACE, K, 'C2')
        em.furo(0, y, 8, CAV_TOPO, K, 'C1'); e.face(D - E / 2, e.alt(E + y), K)
    for x, t in ((22, S), (68, K)):
        ponta(td, x, t, 'L2'); ponta(td, x, t, 'L1'); d.face(x, d.alt(H - E / 2), t); fy.face(x, fy.C - E / 2, t)
        ponta(ty, x, t, 'L2'); e.face(x, e.alt(H - E / 2), t)
        ponta(ty, x, K, 'L1'); td.furo(0, Y - x, 8, CAV_FACE, K, 'C1')
    for x, t in ((22, K), (50, S), (78, K)): ponta(tt, x, t, 'L2'); d.face(D - E / 2, d.alt(H - x), t)
    ps = [d, e, base, by, fy, em, fundo, td, tt, ty]
    topo = VAO_PERFIL if puxador == 'perfil' else FOLGA; h = H - topo - FOLGA
    wd = larg(W); we = larg(P) if portas == 'livres' else P - D - 2 * FOLGA
    for lado, w, l in (('direita', wd, d), ('esquerda', we, e)):
        ps.append(_porta(h, w, lado, FOLGA, l, puxador == 'perfil', fer, 'Porta ' + lado, desloca=False, dob='dobradiça 35 reta 165°'))
    if prateleiras:
        hc = H / 2 - 15; pr, py = Peca('Prateleira', W - 2 * E, r1(A - 70), 'C1'), Peca('Prateleira y', P - E - (D - 70), Y - 70, 'C1')
        for x in (M, pr.L - M):
            for y in (8, pr.C - 8): pr.furo(x, y, 3, 10, 'cantoneira')
            d.furo(70 + x, d.alt(hc), 3, 10, 'cantoneira'); fy.furo(70 + x, hc - E, 3, 10, 'cantoneira')
        for x in (M, py.L - M):
            py.furo(x, 8, 3, 10, 'cantoneira'); e.furo(70 + x, e.alt(hc), 3, 10, 'cantoneira')
            ponta(py, x, K, 'L1'); pr.furo(0, py.L - x, 8, CAV_FACE, K, 'C1')
        ps += [pr, py]; fer['cantoneira 2 furos'] += 6; fer['parafuso 4,0x16'] += 12
    if portas == 'livres':
        ry, rx = Peca('Régua do canto y', H - 2 * FOLGA, E + REGUA, 'C2', 'frente'), Peca('Régua do canto', H - 2 * FOLGA, REGUA, 'C2', 'frente')
        for y in (60, ry.C / 2, ry.C - 60): ry.face(E / 2, y, S, 'ext'); rx.furo(0, y, PAR_D, PAR_TOPO, 'parafuso topo', 'C1')
        ps += [ry, rx]; fer['cantoneira 2 furos'] += 4; fer['parafuso 4,0x16'] += 8
        av.append('Régua do canto: desenho nosso, não existe no original. Prenda por dentro com 2 cantoneiras em cima e 2 embaixo.')
    fer['cavilha 8x30'] += sum(1 for p in ps for f in p.furos if f['tipo'] == K and f['prof'] == CAV_TOPO)
    fer['parafuso 4,0x35'] += sum(1 for p in ps for f in p.furos if f['tipo'] == 'parafuso topo')
    if D != 350: av.append('Profundidade diferente de 350: furos deduzidos do original de 350.')
    return Modulo(nome or f'Canto {num(W)} x {num(P)}', ps, fer, av)


def furos_corredica(n):
    """Furos da corrediça telescópica de n mm, a partir do primeiro. 400 e 500 lidos no original; as outras, deduzidas."""
    if n >= 500: return (0, 64, 128, 320, 448)
    if n >= 400: return (0, 64, 128, 320)
    return (0, 64, 128, 64 * ((n - 44) // 64))


def gaveta(I, prof, alt=100, n=1, recuo_lado=13.5, fundo=15.0, fix='parafuso', corredica=400, rebaixo=5.0):
    """Caixa de gaveta. I = vão interno; recuo_lado = espaço da corrediça de cada lado;
    rebaixo = quanto a contra frente e o contra fundo ficam abaixo do topo das laterais."""
    B, altc = r1(I - 2 * recuo_lado - 2 * E), r2(alt - rebaixo)
    rx, rc = alt - 10 - fundo - RASGO_FOLGA, altc - 10 - fundo - RASGO_FOLGA
    t, xs, out = 'parafuso' if fix == 'parafuso' else 'minifix', (22, rc - 22), []
    for lado in ('direita', 'esquerda'):
        l = Peca(f'Lateral {lado} gaveta {n}', prof, alt, 'C1')
        l.rasgos.append((r1(rx), fundo + RASGO_FOLGA, RASGO_PROF))
        for y in (E / 2, prof - E / 2):
            for x in xs: l.face(x + rebaixo, y, t)
        for f in furos_corredica(corredica):       # 34 mm da frente da gaveta até o primeiro
            l.furo(alt / 2, prof - 34 - f if lado == 'direita' else 34 + f, 3, 10, 'corrediça', 'ext')
        out.append(l)
    for fn in ('Contra frente', 'Contra fundo'):
        c = Peca(f'{fn} gaveta {n}', B, altc, 'C1')
        c.rasgos.append((r1(rc), fundo + RASGO_FOLGA, RASGO_PROF))
        for x in xs: c.topo(x, t)
        if fn == 'Contra frente':
            for x, y in ((30, 60), (rc - 30, B / 2), (30, B - 60)): c.furo(x, y, 3, E, 'parafuso da frente')
        out.append(c)
    out.append(Peca(f'Fundo gaveta {n}', B + 15, r1(prof - 15), '', 'caixa' if fundo == E else 'fundo', fundo))
    return out, Counter({'parafuso 4,0x35' if fix == 'parafuso' else 'minifix 15 + pino': 8, 'parafuso 4,0x25': 3})


def gaveteiro(W, H=700, D=550, rodape=0, gavetas=3, fundo=15.0, puxador='perfil', fix='parafuso', fundo_gaveta=15.0, corredica=None, nome=None):
    """Gaveteiro com frentes iguais por fora, como o "Balcão com rodapé Gavetas iguais"."""
    ps, d, e, base, fer, A = _caixa(W, H, D, rodape, fundo, fix)
    topo = VAO_PERFIL if puxador == 'perfil' else FOLGA
    h = r2((H - rodape - topo * gavetas - FOLGA) / gavetas)
    prof = r1((A if fundo else D - E) - 15)          # a gaveta para 15 mm antes do fundo
    corredica = corredica or min(500, int(prof // 50 * 50))
    alt, av, y = r2(h - 36), [], topo                # a caixa fica centrada na frente, 18 em cima e 18 embaixo
    if alt < 85: raise ValueError('gavetas demais para essa altura')
    for i in range(1, gavetas + 1):
        cx, f = gaveta(W - 2 * E, prof, alt, i, fundo=fundo_gaveta, fix=fix, corredica=corredica)
        ps += cx; fer += f
        cf, L = cx[2], W - 2 * FOLGA
        # no desenho da frente, L2 é a borda de baixo
        fr = Peca(f'Frente gaveta {i}', h, L, 'C1 C2 L2' if puxador == 'perfil' else 'C1 C2 L1 L2', 'frente')
        for q in cf.furos:
            if q['tipo'] == 'parafuso da frente': fr.furo(L / 2 - cf.C / 2 + q['y'], h - 23 - q['x'], 3, 10, 'guia da frente')
        for l in (d, e):
            for k in furos_corredica(corredica): l.furo(M + k, l.alt(H - y - h / 2), 3, 10, 'corrediça')
        ps.append(fr)
        fer[f'par corrediça telescópica {corredica}'] += 1
        fer['parafuso 4,0x16'] += 4 * len(furos_corredica(corredica))
        y += h + topo
    if corredica not in (400, 500): av.append(f'Furos da corrediça de {corredica}: deduzidos. Confira no manual dela antes de furar.')
    if puxador == 'perfil': av.append('Vão para puxador perfil entre as gavetas: deduzido da porta.')
    return Modulo(nome or f'Gaveteiro {num(W)}, {gavetas} gavetas', ps, fer, av)


# saídas ---------------------------------------------------------------
def tabela(m):
    l = [m.nome, '%-34s %3s %7s %7s  %-12s %s' % ('peça', 'qt', 'C', 'L', 'fita', 'furos')]
    for p in m.pecas:
        l.append('%-34s %3d %7s %7s  %-12s %d%s' % (p.funcao + (f' ({num(p.esp)}mm)' if p.esp != E else ''), p.q, num(p.C), num(p.L), p.fita or '-', len(p.furos), '  ' + p.obs if p.obs else ''))
    l.append('Fita: ' + ', '.join(f'{k} {v:.2f} m' for k, v in m.fita_m().items()))
    l.append('Área: ' + ', '.join(f'{k[0]} {num(k[1])}mm {v:.2f} m²' for k, v in m.area_m2().items()))
    l.append('Ferragens: ' + ', '.join(f'{v}x {k}' for k, v in m.ferragens.items()))
    return '\n'.join(l + ['AVISO: ' + a for a in m.avisos])


def colar(ms):
    """Lista para "Importar > colar" do serviço completo (TAB)."""
    out = []
    for m in ms:
        for p in m.pecas:
            f = [f'fita {p.mat}' if b in p.fita.split() else '' for b in ('C1', 'C2', 'L1', 'L2')]
            out.append('\t'.join([str(p.q), num(p.C).replace('.', ','), num(p.L).replace('.', ','), p.funcao, *f, f'{p.mat} {num(p.esp)}', m.nome, '']))
    return '\n'.join(out)


def usinagem(p):
    """Usinagem no formato JSON do Corte Cloud (apis.cortecloud.com.br/docs, "importacao-json").
    Cantos: 0 = C1/L2, 1 = C1/L1, 2 = C2/L1, 3 = C2/L2. X corre no comprimento, Y na largura."""
    if not p.furos and not p.rasgos: return None
    hz, vt = [], []
    for f in p.furos:
        cima = f['y'] <= p.C / 2
        if f['face'] in ('L1', 'L2'):
            hz.append(dict(corner=0 if f['face'] == 'L2' else 1, direction='XP', x=0, y=f['x'], z=p.esp / 2, depth=f['prof'], diameter=f['d'], face='i'))
        elif f['face'] in ('C1', 'C2'):
            c = {('C1', 1): 0, ('C1', 0): 1, ('C2', 0): 2, ('C2', 1): 3}[f['face'], int(cima)]
            hz.append(dict(corner=c, direction='YP', x=f['y'] if cima else r1(p.C - f['y']), y=0, z=p.esp / 2, depth=f['prof'], diameter=f['d'], face='i'))
        else:
            vt.append(dict(corner=0 if cima else 1, bolthole=f['tipo'] in ('parafuso passante', 'parafuso da frente'), x=f['y'] if cima else r1(p.C - f['y']), y=f['x'], depth=f['prof'], diameter=f['d'], face='i' if f['face'] == 'int' else 'e'))
    rg = None
    if p.rasgos:
        x0, lg, pr = p.rasgos[0]
        rg = dict(face='i', depth=pr, width=r1(lg), distance=r1(p.L - x0 - lg))
    return dict(x=p.C, y=p.L, z=p.esp, startSide=0, horizontalDrills=hz, verticalDrills=vt, furrowMachining=rg, furrowMachiningPair=None)


def grava_json(ms, arq):
    """Arquivo para "Importar peças > Carregar arquivo Cortecloud" (serviço completo, no computador)."""
    ps = []
    for m in ms:
        for p in m.pecas:
            b = {k.lower(): (f'fita {p.mat}' if k in p.fita.split() else None) for k in ('C1', 'C2', 'L1', 'L2')}
            ps.append(dict(quantity=p.q, c=p.C, l=p.L, function=p.funcao, complement=m.nome, **b, material=f'{p.mat} {num(p.esp)}', machining=usinagem(p)))
    json.dump(dict(parts=ps), open(arq, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def grava_csv(ms, arq):
    with open(arq, 'w', newline='', encoding='utf-8-sig') as fh:
        w = csv.writer(fh, delimiter=';')
        w.writerow(['módulo', 'peça', 'C', 'L', 'face', 'x (de C1)', 'y (de L2)', 'ø', 'prof.', 'tipo'])
        v = lambda t: num(t).replace('.', ',')
        for m in ms:
            for p in m.pecas:
                for x0, lg, pr in p.rasgos: w.writerow([m.nome, p.funcao, v(p.C), v(p.L), 'int', v(x0), 'inteiro', v(lg), v(pr), 'rasgo do fundo'])
                for f in p.furos: w.writerow([m.nome, p.funcao, v(p.C), v(p.L), f['face'], v(f['x']), v(f['y']), v(f['d']), v(f['prof']), f['tipo']])


def svg_peca(p, lado=340):
    """Desenho no mesmo estilo do Corte Cloud."""
    s = 276 / max(p.C, p.L); X0, Y0 = (lado - p.L * s) / 2, (lado - p.C * s) / 2
    o = [f'<g><rect width="{lado}" height="{lado}" rx="4" fill="#f4f4f4" stroke="#ddd"/>',
         f'<rect x="{X0:.2f}" y="{Y0:.2f}" width="{p.L*s:.2f}" height="{p.C*s:.2f}" fill="#feebb0" stroke="#888" stroke-width=".4"/>']
    b = {'C1': (X0 - 2, Y0, X0 - 2, Y0 + p.C * s), 'C2': (X0 + p.L * s + 2, Y0, X0 + p.L * s + 2, Y0 + p.C * s),
         'L2': (X0, Y0 - 2, X0 + p.L * s, Y0 - 2), 'L1': (X0, Y0 + p.C * s + 2, X0 + p.L * s, Y0 + p.C * s + 2)}
    for k in p.fita.split(): o.append('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="#b80f35" stroke-width="4"/>' % b[k])
    for x0, lg, _ in p.rasgos: o.append(f'<rect x="{X0+x0*s:.2f}" y="{Y0:.2f}" width="{lg*s:.2f}" height="{p.C*s:.2f}" fill="#888"/>')
    for f in p.furos:
        x, y, r = X0 + f['x'] * s, Y0 + f['y'] * s, f['d'] / 2 * s
        if f['face'] in ('L1', 'L2'):
            pr = f['prof'] * s; o.append(f'<rect x="{x-r:.2f}" y="{y if f["face"]=="L2" else y-pr:.2f}" width="{2*r:.2f}" height="{pr:.2f}" fill="#888"/>')
        elif f['face'] == 'C2': o.append(f'<rect x="{x-f["prof"]*s:.2f}" y="{y-r:.2f}" width="{f["prof"]*s:.2f}" height="{2*r:.2f}" fill="#888"/>')
        else: o.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}" fill="#666" stroke="#444" stroke-width=".6" opacity="{1 if f["face"]=="int" else .5}"/>')
    t = lambda x, y, tx: f'<text x="{x:.1f}" y="{y:.1f}" font-size="11" fill="#888" text-anchor="middle" font-family="sans-serif">{tx}</text>'
    o += [t(lado / 2, 14, p.funcao), t(lado / 2, 26, num(p.L)), t(22, lado / 2, num(p.C))]
    return ''.join(o) + '</g>'


def grava_svg(ms, arq, col=4):
    ps = [p for m in ms for p in m.pecas]; L = 350
    with open(arq, 'w') as fh:
        fh.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {col*L} {-(-len(ps)//col)*L}">' +
                 ''.join(f'<g transform="translate({i%col*L+5},{i//col*L+5})">{svg_peca(p)}</g>' for i, p in enumerate(ps)) + '</svg>')


if __name__ == '__main__':
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('tipo', choices=['balcao', 'gaveteiro', 'canto'])
    for k, v in dict(largura=900, altura=700, profundidade=550, rodape=0, fundo=15).items(): a.add_argument('--' + k, type=float, default=float(v))
    a.add_argument('--portas', type=int, default=2); a.add_argument('--prateleiras', type=int, default=1)
    a.add_argument('--gavetas', type=int, default=3); a.add_argument('--puxador', choices=['perfil', 'comum'], default='perfil')
    a.add_argument('--fixacao', choices=['parafuso', 'cavilha'], default='parafuso'); a.add_argument('--parede2', type=float, default=800.0); a.add_argument('--portas-canto', choices=['livres', 'original'], default='livres'); a.add_argument('--fundo-gaveta', type=float, default=15.0)
    a.add_argument('--json'); a.add_argument('--csv'); a.add_argument('--svg'); a.add_argument('--colar', action='store_true')
    o = a.parse_args(); c = (o.largura, o.altura, o.profundidade, o.rodape)
    if o.tipo == 'canto': m = canto(o.largura, o.parede2, o.altura, o.profundidade if '--profundidade' in ' '.join(sys.argv) else 350.0, o.prateleiras, o.puxador, o.portas_canto)
    else: m = balcao(*c, portas=o.portas, prateleiras=o.prateleiras, fundo=o.fundo, puxador=o.puxador, fix=o.fixacao) if o.tipo == 'balcao' else gaveteiro(*c, gavetas=o.gavetas, fundo=o.fundo, puxador=o.puxador, fix=o.fixacao, fundo_gaveta=o.fundo_gaveta)
    print(colar([m]) if o.colar else tabela(m))
    if o.json: grava_json([m], o.json)
    if o.csv: grava_csv([m], o.csv)
    if o.svg: grava_svg([m], o.svg)
