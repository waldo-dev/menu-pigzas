"""Generate the builder's independent SVG layers from Pigzas' existing artwork."""
import sys
import random
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import ilustraciones as art

target = Path(__file__).resolve().parents[1] / 'public' / 'ilustraciones' / 'builder'
target.mkdir(parents=True, exist_ok=True)
layers = {'base': art.base_pizza(200, 150, 118, random.Random(42))}
for name in ['choclo', 'cebolla', 'cebolla_morada', 'pimenton', 'tomate', 'aceituna', 'jalapeno', 'jamon_vegano', 'choricillo', 'jamon', 'salame', 'pepperoni']:
    layers[name] = art.esparcir(200, 150, 80, [(name, 11)], random.Random(100 + len(name)))
for name, body in layers.items():
    (target / f'{name}.svg').write_text(art.svg(body, art.solo_defs()), encoding='utf-8')
