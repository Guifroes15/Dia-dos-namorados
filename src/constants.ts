import { Product, StyleType } from './types';

// Imagens de luxo que combinam com a estética Victor Hugo
export const IMAGES = {
  klassik: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
  modern: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
  fashion: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800",
  chic: "https://images.unsplash.com/photo-1566150905458-1bf1fd111c36?auto=format&fit=crop&q=80&w=800",
  minimal: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800",
  luxury: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800",
};

export const STYLES: StyleType[] = ['Elegante', 'Fashion', 'Casual Chic', 'Moderna', 'Minimalista'];

export const BUDGET_LABELS = {
  1: 'Até R$ 300',
  2: 'R$ 300–600',
  3: 'R$ 600–1.200',
  4: 'Acima de R$ 1.200'
};

export const BUDGET_SUBTITLES = {
  1: 'Carinhoso',
  2: 'Especial',
  3: 'Surpreendente',
  4: 'Inesquecível'
};

export const PRODUCTS: Record<string, Record<number, Product[]>> = {
  'Elegante': {
    1: [
      { img: IMAGES.chic, n: 'Tiracolo Classic Gold', p: 'R$ 280', s: 'heart', sl: 'Presente Perfeito' },
      { img: IMAGES.minimal, n: 'Clutch Noturna', p: 'R$ 290', s: 'star', sl: 'Edição Especial' }
    ],
    2: [
      { img: IMAGES.klassik, n: 'Shoulder Bag Monograma', p: 'R$ 550', s: 'hot', sl: 'Mais Vendida' },
      { img: IMAGES.modern, n: 'Handbag Executiva', p: 'R$ 580', s: 'star', sl: 'Destaque' }
    ],
    3: [
      { img: IMAGES.luxury, n: 'Tote Relevo Premium', p: 'R$ 950', s: 'heart', sl: 'Exclusiva' },
      { img: IMAGES.fashion, n: 'Bolsa de Mão Soft', p: 'R$ 1.100', s: 'hot', sl: 'Mais Desejada' }
    ],
    4: [
      { img: IMAGES.luxury, n: 'Hobo Couro Legítimo', p: 'R$ 1.800', s: 'star', sl: 'Item de Luxo' },
      { img: IMAGES.klassik, n: 'Satchel Heritage', p: 'R$ 2.100', s: 'heart', sl: 'Inesquecível' }
    ]
  }
  // Os outros estilos seguem o mesmo padrão ou utilizam o fallback para Elegante
};

export const COMBOS: Record<number, string> = {
  1: 'Bolsa Tiracolo + Embalagem Premium VH',
  2: 'Bolsa Shoulder + Cartão Exclusivo VH',
  3: 'Bolsa Tote + Kit Luxo Dia dos Namorados',
  4: 'Bolsa Heritage + Experiência VIP VH'
};
