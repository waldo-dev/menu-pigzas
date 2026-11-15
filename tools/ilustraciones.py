"""
Genera las ilustraciones SVG de Pigzas (estilo caricatura, como el logo).
Uso:  python tools/ilustraciones.py
Salida: public/ilustraciones/*.svg

Para una pizza nueva, agrega una entrada en PIZZAS con sus ingredientes.
"""
import math
import os
import random

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "ilustraciones")
INK = "#3a2420"
SW = 3  # grosor de contorno

# ---------------------------------------------------------------- fondo
def fondo(color_a="#fff3e6", color_b="#ffd9df", check="#f4a3a8"):
    """Mantel a cuadros suave + viñeta."""
    return f"""
  <defs>
    <pattern id="mantel" width="40" height="40" patternUnits="userSpaceOnUse">
      <rect width="40" height="40" fill="{color_a}"/>
      <rect width="20" height="20" fill="{check}" opacity=".35"/>
      <rect x="20" y="20" width="20" height="20" fill="{check}" opacity=".35"/>
      <rect width="40" height="20" fill="{check}" opacity=".12"/>
    </pattern>
    <radialGradient id="vig" cx="50%" cy="50%" r="70%">
      <stop offset="55%" stop-color="{color_b}" stop-opacity="0"/>
      <stop offset="100%" stop-color="{color_b}" stop-opacity=".9"/>
    </radialGradient>
    <filter id="sombra" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#3a2420" flood-opacity=".28"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="url(#mantel)"/>
  <rect width="400" height="300" fill="url(#vig)"/>"""


def solo_defs():
    """Solo las definiciones (sombra), sin mantel: para usar sobre fondos de color."""
    return """
  <defs>
    <filter id="sombra" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity=".35"/>
    </filter>
  </defs>"""


def svg(body, bg=None):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">{bg or fondo()}{body}\n</svg>\n'


# ---------------------------------------------------------------- base pizza
def blob(cx, cy, r, n, jitter, rng):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        rr = r * (1 + rng.uniform(-jitter, jitter))
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    # curva suave (Catmull-Rom → Bezier)
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + "Z"


def base_pizza(cx, cy, r, rng, salsa="#d9452b", queso="#ffd25a", queso2="#ffe79a", bbq=False):
    out = [f'<g filter="url(#sombra)">',
           f'<circle cx="{cx}" cy="{cy}" r="{r+10}" fill="#f6e7d2" stroke="{INK}" stroke-width="{SW}"/>',  # plato/tabla
           f'<path d="{blob(cx, cy, r, 22, .03, rng)}" fill="#e9a54b" stroke="{INK}" stroke-width="{SW}"/>',
           '</g>']
    # tostado del borde
    for _ in range(14):
        a = rng.uniform(0, 2 * math.pi)
        rr = r * rng.uniform(.9, .97)
        out.append(f'<ellipse cx="{cx+rr*math.cos(a):.1f}" cy="{cy+rr*math.sin(a):.1f}" rx="{rng.uniform(3,6):.1f}" ry="{rng.uniform(2,3.5):.1f}" fill="#c47a2c" opacity=".7" transform="rotate({math.degrees(a)+90:.0f} {cx+rr*math.cos(a):.1f} {cy+rr*math.sin(a):.1f})"/>')
    out.append(f'<path d="{blob(cx, cy, r*.84, 18, .04, rng)}" fill="{"#8a3b1c" if bbq else salsa}"/>')
    out.append(f'<path d="{blob(cx, cy, r*.78, 26, .09, rng)}" fill="{queso}"/>')
    for _ in range(16):  # brillos de queso
        a = rng.uniform(0, 2 * math.pi); rr = rng.uniform(0, r * .7)
        out.append(f'<ellipse cx="{cx+rr*math.cos(a):.1f}" cy="{cy+rr*math.sin(a):.1f}" rx="{rng.uniform(5,12):.1f}" ry="{rng.uniform(3,7):.1f}" fill="{queso2}" opacity=".85"/>')
    for _ in range(10):  # gratinado
        a = rng.uniform(0, 2 * math.pi); rr = rng.uniform(0, r * .72)
        out.append(f'<circle cx="{cx+rr*math.cos(a):.1f}" cy="{cy+rr*math.sin(a):.1f}" r="{rng.uniform(2,4):.1f}" fill="#e0952f" opacity=".55"/>')
    return "\n  ".join(out)


# ---------------------------------------------------------------- ingredientes
def t_pepperoni(x, y, rng, s=1):
    r = 13 * s
    dots = "".join(f'<circle cx="{x+rng.uniform(-r*.5,r*.5):.1f}" cy="{y+rng.uniform(-r*.5,r*.5):.1f}" r="1.6" fill="#8e1f24"/>' for _ in range(4))
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#c8323a" stroke="{INK}" stroke-width="2"/><circle cx="{x-r*.3:.1f}" cy="{y-r*.3:.1f}" r="{r*.35:.1f}" fill="#e2585d" opacity=".7"/>{dots}'


def t_aceituna(x, y, rng, s=1):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{6.5*s:.1f}" fill="#2b2522" stroke="{INK}" stroke-width="1.5"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{2.6*s:.1f}" fill="#ffe79a"/>'


def t_champinon(x, y, rng, s=1, rot=None):
    a = rng.uniform(0, 360) if rot is None else rot
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})">'
            f'<path d="M-11,2 C-11,-10 11,-10 11,2 Z" fill="#b98a63" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>'
            f'<rect x="-4" y="1" width="8" height="9" rx="3" fill="#ead2b5" stroke="{INK}" stroke-width="2"/></g>')


def t_pimenton(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<rect x="{x-6*s:.1f}" y="{y-4*s:.1f}" width="{12*s:.1f}" height="{8*s:.1f}" rx="2.5" fill="#43a047" stroke="{INK}" stroke-width="1.8" transform="rotate({a:.0f} {x:.1f} {y:.1f})"/>'


def t_choclo(x, y, rng, s=1):
    return "".join(f'<ellipse cx="{x+dx:.1f}" cy="{y+dy:.1f}" rx="{3.6*s:.1f}" ry="{3*s:.1f}" fill="#ffdd33" stroke="#c99a00" stroke-width="1"/>'
                   for dx, dy in [(0, 0), (6, 2), (-5, 3), (2, -5)][: rng.randint(2, 4)])


def t_jamon(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="{blob(0,0,11*s,6,.18,rng)}" fill="#f4a7b0" stroke="{INK}" stroke-width="2" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f})"/><path d="M{x-5:.1f},{y-2:.1f} q5,-4 10,0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>'


def t_tocino(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})">'
            f'<path d="M-16,-4 q8,-6 16,0 t16,0 v8 q-8,-6 -16,0 t-16,0 z" fill="#c9604f" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>'
            f'<path d="M-14,0 q7,-5 14,0 t14,0" fill="none" stroke="#f3b2a2" stroke-width="2.2"/></g>')


def t_choricillo(x, y, rng, s=1):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{8*s:.1f}" fill="#a8432f" stroke="{INK}" stroke-width="2"/><circle cx="{x-2:.1f}" cy="{y-1:.1f}" r="1.5" fill="#f0c3a0"/><circle cx="{x+3:.1f}" cy="{y+2:.1f}" r="1.3" fill="#f0c3a0"/>'


def t_pollo(x, y, rng, s=1):
    return f'<path d="{blob(x,y,8*s,7,.3,rng)}" fill="#e8c48f" stroke="{INK}" stroke-width="1.8"/><path d="M{x-4:.1f},{y:.1f} l7,-3" stroke="#c99a5b" stroke-width="1.5"/>'


def t_pina(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="M-8,6 L8,6 L0,-9 Z" fill="#ffd84d" stroke="{INK}" stroke-width="2" stroke-linejoin="round" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})"/>'


def t_tomate(x, y, rng, s=1):
    r = 12 * s
    seeds = "".join(f'<ellipse cx="{x+r*.5*math.cos(k):.1f}" cy="{y+r*.5*math.sin(k):.1f}" rx="1.6" ry="2.4" fill="#ffe0a0" transform="rotate({math.degrees(k):.0f} {x+r*.5*math.cos(k):.1f} {y+r*.5*math.sin(k):.1f})"/>' for k in [0, 2.1, 4.2])
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#e5483a" stroke="{INK}" stroke-width="2"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r*.75:.1f}" fill="#f0705f"/>{seeds}'


def t_cebolla(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="M-10,0 q10,-10 20,0" fill="none" stroke="#b5732f" stroke-width="3.5" stroke-linecap="round" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})"/>'


def t_cebolla_morada(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="M-9,0 q9,-9 18,0" fill="none" stroke="#9c4f9e" stroke-width="3" stroke-linecap="round" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})"/>'


def t_albahaca(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="M0,-10 C8,-4 8,6 0,10 C-8,6 -8,-4 0,-10Z" fill="#3f9b3a" stroke="{INK}" stroke-width="1.8" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s})"/><path d="M{x:.1f},{y-8:.1f} L{x:.1f},{y+8:.1f}" stroke="#7cc46f" stroke-width="1.2" transform="rotate({a:.0f} {x:.1f} {y:.1f})"/>'


def t_salame(x, y, rng, s=1):
    r = 12 * s
    fat = "".join(f'<circle cx="{x+rng.uniform(-r*.6,r*.6):.1f}" cy="{y+rng.uniform(-r*.6,r*.6):.1f}" r="{rng.uniform(1.2,2.2)*s:.1f}" fill="#f6d7d0"/>' for _ in range(6))
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#8f2a35" stroke="{INK}" stroke-width="2"/>{fat}'


def t_jalapeno(x, y, rng, s=1):
    r = 7 * s
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#2f8f3a" stroke="{INK}" stroke-width="1.8"/>'
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*.55:.1f}" fill="#bfe3a6"/>'
            f'<circle cx="{x-1.5:.1f}" cy="{y:.1f}" r="1" fill="#f3f0c8"/><circle cx="{x+1.5:.1f}" cy="{y+1:.1f}" r="1" fill="#f3f0c8"/>')


def t_jamon_vegano(x, y, rng, s=1):
    a = rng.uniform(0, 360)
    return f'<path d="{blob(0,0,11*s,6,.18,rng)}" fill="#f2c6a8" stroke="{INK}" stroke-width="2" transform="translate({x:.1f} {y:.1f}) rotate({a:.0f})"/><path d="M{x-5:.1f},{y-2:.1f} q5,-4 10,0" fill="none" stroke="#7cc46f" stroke-width="1.6"/>'


TOP = {
    "salame": (t_salame, 28), "jalapeno": (t_jalapeno, 18), "jamon_vegano": (t_jamon_vegano, 26),
    "pepperoni": (t_pepperoni, 32), "aceituna": (t_aceituna, 18), "champinon": (t_champinon, 26),
    "pimenton": (t_pimenton, 18), "choclo": (t_choclo, 18), "jamon": (t_jamon, 26), "tocino": (t_tocino, 36),
    "choricillo": (t_choricillo, 20), "pollo": (t_pollo, 20), "pina": (t_pina, 20), "tomate": (t_tomate, 30),
    "cebolla": (t_cebolla, 22), "cebolla_morada": (t_cebolla_morada, 20), "albahaca": (t_albahaca, 22),
}


def esparcir(cx, cy, R, ingredientes, rng, region=None, s=1.45):
    """Coloca ingredientes sin que se encimen demasiado. ingredientes: [(nombre, cantidad)]"""
    puestos, out = [], []
    orden = [n for n, c in ingredientes for _ in range(c)]
    # los grandes primero
    orden.sort(key=lambda n: -TOP[n][1])
    for name in orden:
        fn, size = TOP[name]
        size *= s
        for _ in range(250):
            a = rng.uniform(0, 2 * math.pi); rr = R * math.sqrt(rng.uniform(0, 1))
            if region is not None:
                a = rng.uniform(*region)
            x, y = cx + rr * math.cos(a), cy + rr * math.sin(a)
            if all(math.hypot(x - px, y - py) > (size + ps) * .5 for px, py, ps in puestos):
                puestos.append((x, y, size)); out.append(fn(x, y, rng, s)); break
    return "\n  ".join(out)


def pizza(nombre, ingredientes, seed, **kw):
    rng = random.Random(seed)
    cx, cy, r = 200, 150, 118
    body = base_pizza(cx, cy, r, rng, **kw) + "\n  " + esparcir(cx, cy, r * .7, ingredientes, rng)
    return svg("\n  " + body)


def pizza_cuartos(seed):
    """Arma tu Pigza: cada cuarto con un ingrediente distinto + líneas de corte."""
    rng = random.Random(seed)
    cx, cy, r = 200, 150, 118
    body = base_pizza(cx, cy, r, rng)
    quads = [("pepperoni", 3), ("champinon", 4), ("aceituna", 7), ("pimenton", 7)]
    for i, (n, c) in enumerate(quads):
        a0 = i * math.pi / 2 + .18
        body += "\n  " + esparcir(cx, cy, r * .7, [(n, c)], rng, region=(a0, a0 + math.pi / 2 - .36))
    for k in range(4):
        a = k * math.pi / 4 * 2 + math.pi / 4
        body += f'\n  <line x1="{cx:.0f}" y1="{cy:.0f}" x2="{cx+r*.84*math.cos(a):.1f}" y2="{cy+r*.84*math.sin(a):.1f}" stroke="#c47a2c" stroke-width="2.5" opacity=".7"/>'
    # signo "+" de armar
    body += f'\n  <g transform="translate(338 58)"><circle r="26" fill="#c8102e" stroke="{INK}" stroke-width="{SW}"/><path d="M-11,0 H11 M0,-11 V11" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>'
    return svg("\n  " + body)


# ---------------------------------------------------------------- otros productos
def alitas(seed=7, con_pizza=False):
    rng = random.Random(seed)
    body = []
    if con_pizza:
        prng = random.Random(seed + 1)
        body.append(f'<g transform="translate(-55 0)">{base_pizza(200,150,95,prng)}{esparcir(200,150,60,[("pepperoni",4),("champinon",3),("tocino",2)],prng)}</g>')
        px, py, pr = 285, 175, 75
    else:
        px, py, pr = 200, 158, 108
    body.append(f'<g filter="url(#sombra)"><ellipse cx="{px}" cy="{py}" rx="{pr}" ry="{pr*.78:.0f}" fill="#fff" stroke="{INK}" stroke-width="{SW}"/></g>')
    body.append(f'<ellipse cx="{px}" cy="{py}" rx="{pr*.82:.0f}" ry="{pr*.62:.0f}" fill="#f3ece4"/>')
    n = 4 if con_pizza else 6
    for i in range(n):
        a = 2 * math.pi * i / n + rng.uniform(-.2, .2)
        x = px + pr * .42 * math.cos(a); y = py + pr * .3 * math.sin(a)
        s = pr / 108
        body.append(
            f'<g transform="translate({x:.1f} {y:.1f}) rotate({math.degrees(a)+rng.uniform(-30,30):.0f}) scale({s:.2f})">'
            f'<path d="M-30,-12 C-10,-22 18,-18 26,-6 C32,4 24,16 8,16 C-10,18 -30,10 -32,0 Z" fill="#9a3b16" stroke="{INK}" stroke-width="2.5"/>'
            f'<path d="M-24,-8 C-8,-15 12,-12 20,-4" fill="none" stroke="#d9773e" stroke-width="4" stroke-linecap="round" opacity=".8"/>'
            f'<circle cx="30" cy="0" r="6" fill="#f5e6d3" stroke="{INK}" stroke-width="2"/></g>')
    # sésamo
    for _ in range(14):
        x = px + rng.uniform(-pr * .6, pr * .6); y = py + rng.uniform(-pr * .4, pr * .4)
        body.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="2" ry="1.2" fill="#fff6d8"/>')
    # salsa
    sx, sy = (px + pr * .95, py - pr * .7) if not con_pizza else (362, 88)
    body.append(f'<g filter="url(#sombra)"><ellipse cx="{sx:.0f}" cy="{sy:.0f}" rx="24" ry="18" fill="#fff" stroke="{INK}" stroke-width="{SW}"/></g><ellipse cx="{sx:.0f}" cy="{sy:.0f}" rx="17" ry="12" fill="#7a2d12"/><ellipse cx="{sx-5:.0f}" cy="{sy-4:.0f}" rx="5" ry="3" fill="#b5502a"/>')
    return svg("\n  " + "\n  ".join(body))


def salchipapas(seed=11):
    rng = random.Random(seed)
    b = []
    b.append(f'<g filter="url(#sombra)"><path d="M90,120 L310,120 L290,250 Q200,268 110,250 Z" fill="#c8102e" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/></g>')
    # papas
    fries = []
    for i in range(26):
        x = rng.uniform(105, 295); h = rng.uniform(60, 95); w = 13
        a = rng.uniform(-18, 18)
        fries.append(f'<rect x="{x-w/2:.1f}" y="{125-h:.1f}" width="{w}" height="{h+20:.1f}" rx="3" fill="#ffcf4d" stroke="{INK}" stroke-width="2" transform="rotate({a:.0f} {x:.1f} 125)"/>')
    b += fries
    # vienesas
    for _ in range(7):
        x = rng.uniform(120, 280); y = rng.uniform(70, 115)
        b.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="14" ry="10" fill="#d0583a" stroke="{INK}" stroke-width="2" transform="rotate({rng.uniform(-30,30):.0f} {x:.1f} {y:.1f})"/><ellipse cx="{x:.1f}" cy="{y:.1f}" rx="9" ry="6" fill="#ec8f73"/>')
    # salsas (ketchup y mayo)
    b.append(f'<path d="M120,80 q30,-14 60,0 t60,0 t40,4" fill="none" stroke="#e23b2e" stroke-width="6" stroke-linecap="round"/>')
    b.append(f'<path d="M130,98 q30,-12 55,0 t60,0" fill="none" stroke="#fff8dc" stroke-width="5" stroke-linecap="round"/>')
    b.append(f'<path d="M110,170 Q200,185 290,170" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>')
    b.append(f'<text x="200" y="225" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="26" fill="#fff">PIGZAS</text>')
    return svg("\n  " + "\n  ".join(b))


def lata(color="#c8102e", seed=3):
    b = []
    b.append(f'<g filter="url(#sombra)" transform="translate(200 150)">'
             f'<rect x="-48" y="-95" width="96" height="190" rx="18" fill="{color}" stroke="{INK}" stroke-width="{SW}"/>'
             f'<rect x="-44" y="-95" width="88" height="16" rx="6" fill="#d9d9d9" stroke="{INK}" stroke-width="2"/>'
             f'<rect x="-44" y="79" width="88" height="16" rx="6" fill="#d9d9d9" stroke="{INK}" stroke-width="2"/>'
             f'<rect x="-34" y="-70" width="10" height="140" rx="5" fill="#fff" opacity=".35"/>'
             f'<path d="M-48,0 q24,-18 48,0 t48,0 v24 q-24,-18 -48,0 t-48,0z" fill="#fff" opacity=".9"/>'
             f'<circle cx="0" cy="-40" r="20" fill="#ffc2c8" stroke="{INK}" stroke-width="2"/>'
             f'<ellipse cx="0" cy="-37" rx="10" ry="7" fill="#f4a3a8" stroke="{INK}" stroke-width="2"/>'
             f'<ellipse cx="-3.5" cy="-37" rx="1.8" ry="2.6" fill="{INK}"/><ellipse cx="3.5" cy="-37" rx="1.8" ry="2.6" fill="{INK}"/>'
             f'<circle cx="-8" cy="-48" r="2.2" fill="{INK}"/><circle cx="8" cy="-48" r="2.2" fill="{INK}"/>'
             f'</g>')
    # gotas
    for x, y in [(150, 90), (255, 120), (148, 210), (262, 200)]:
        b.append(f'<path d="M{x},{y} q-6,10 0,14 q6,-4 0,-14z" fill="#bfe6ff" stroke="{INK}" stroke-width="1.5"/>')
    return svg("\n  " + "\n  ".join(b), fondo("#eaf6ff", "#cfe9ff", "#9fd3f5"))


def botella(seed=5):
    b = [f'<g filter="url(#sombra)" transform="translate(200 150)">'
         f'<path d="M-16,-120 h32 v18 q0,12 12,26 q18,22 18,52 v120 q0,14 -14,14 h-64 q-14,0 -14,-14 v-120 q0,-30 18,-52 q12,-14 12,-26z" fill="#ff6b6b" fill-opacity=".85" stroke="{INK}" stroke-width="{SW}"/>'
         f'<rect x="-18" y="-132" width="36" height="16" rx="4" fill="#c8102e" stroke="{INK}" stroke-width="2"/>'
         f'<rect x="-46" y="0" width="92" height="56" rx="6" fill="#fff" stroke="{INK}" stroke-width="2"/>'
         f'<text x="0" y="36" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="20" fill="#c8102e">1.5 L</text>'
         f'<rect x="-34" y="-50" width="8" height="40" rx="4" fill="#fff" opacity=".45"/>'
         f'</g>']
    for x, y, r in [(140, 80, 6), (262, 110, 4), (150, 220, 5), (258, 230, 7)]:
        b.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="#9fd3f5" stroke-width="2"/>')
    return svg("\n  " + "\n  ".join(b), fondo("#eaf6ff", "#cfe9ff", "#9fd3f5"))


def dos_pizzas(seed=21, transparente=False):
    rng = random.Random(seed)
    a = f'<g transform="translate(-70 10) scale(.82) translate(44 33)">{base_pizza(200,150,118,rng)}{esparcir(200,150,78,[("pepperoni",6),("pimenton",8)],rng)}</g>'
    b = f'<g transform="translate(95 -20) scale(.82) translate(44 33)">{base_pizza(200,150,118,rng)}{esparcir(200,150,78,[("tocino",3),("champinon",4),("pollo",4)],rng)}</g>'
    badge = (f'<g transform="translate(200 238) rotate(-8)"><rect x="-58" y="-28" width="116" height="56" rx="16" fill="#c8102e" stroke="{INK}" stroke-width="{SW}"/>'
             f'<text x="0" y="12" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="36" fill="#fff">2x1</text></g>')
    return svg("\n  " + a + "\n  " + b + "\n  " + badge, solo_defs() if transparente else None)


# ---------------------------------------------------------------- decoraciones sueltas (fondo transparente)
def suelto(fn, size=60, seed=1, s=2.2):
    rng = random.Random(seed)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-{size/2} -{size/2} {size} {size}">{fn(0, 0, rng, s)}</svg>\n'


PIZZAS = {
    "pigza-choriza": ([("champinon", 7), ("choricillo", 8), ("cebolla", 10)], 101, {}),
    "napolitana": ([("jamon", 5), ("tomate", 5), ("aceituna", 7), ("albahaca", 3)], 102, {}),
    "hawaiana": ([("jamon", 8), ("pina", 11)], 103, {}),
    "carnivora": ([("jamon", 4), ("pepperoni", 5), ("choricillo", 5), ("pollo", 5)], 104, {}),
    "jamon-queso": ([("jamon", 12)], 105, {}),
    "vegetariana": ([("champinon", 5), ("pimenton", 7), ("choclo", 6), ("aceituna", 6), ("cebolla_morada", 5)], 106, {}),
    "vegan-pigza": ([("champinon", 5), ("pimenton", 6), ("tomate", 4), ("aceituna", 6), ("albahaca", 4)], 107, {"queso": "#fff1c9", "queso2": "#fffaf0"}),
    "pigza-tocina": ([("tocino", 6), ("pollo", 6), ("champinon", 6)], 108, {"bbq": True}),
    "pepperoni-pimenton": ([("pepperoni", 10), ("pimenton", 12)], 109, {}),
    # Combinaciones de 2 ingredientes con la lista real de Pigzas (2026)
    "jamon-tomate": ([("jamon", 7), ("tomate", 6)], 110, {}),
    "choricillo-cebolla": ([("choricillo", 9), ("cebolla", 10)], 111, {}),
    "salame-aceituna": ([("salame", 8), ("aceituna", 9)], 112, {}),
    "pepperoni-jalapeno": ([("pepperoni", 9), ("jalapeno", 10)], 113, {}),
    "choclo-tomate": ([("choclo", 10), ("tomate", 6)], 114, {}),
    "jamon-vegano-cebolla": ([("jamon_vegano", 8), ("cebolla_morada", 9)], 115, {}),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    files = {}
    for name, (ings, seed, kw) in PIZZAS.items():
        files[name] = pizza(name, ings, seed, **kw)
    files["arma-tu-pigza"] = pizza_cuartos(201)
    files["promo-2x1"] = dos_pizzas()
    files["promo-2x1-solo"] = dos_pizzas(transparente=True)
    files["promo-pigza-alitas"] = alitas(seed=8, con_pizza=True)
    files["alitas-bbq"] = alitas()
    files["salchipapas"] = salchipapas()
    files["bebida-lata"] = lata()
    files["bebida-15"] = botella()
    for n, fn in [("pepperoni", t_pepperoni), ("champinon", lambda x, y, r, s: t_champinon(x, y, r, s, rot=-12)), ("aceituna", t_aceituna),
                  ("albahaca", t_albahaca), ("tomate", t_tomate), ("pimenton", t_pimenton)]:
        files["deco-" + n] = suelto(fn, seed=len(n))
    for name, content in files.items():
        with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as f:
            f.write(content)
    print(len(files), "ilustraciones en", os.path.abspath(OUT))
