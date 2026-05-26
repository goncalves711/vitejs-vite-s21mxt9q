import { useState } from 'react';

// ============================================================
// DATA
// ============================================================
const CATEGORIES = [
  { id: 'restaurantes', label: 'Restaurantes', icon: '🍽️' },
  { id: 'bares', label: 'Bares', icon: '🍺' },
  { id: 'medicos', label: 'Médicos', icon: '🩺' },
  { id: 'comercio', label: 'Comércio', icon: '🛍️' },
  { id: 'atracoes', label: 'Atrações', icon: '🏖️' },
  { id: 'servicos', label: 'Serviços', icon: '✂️' },
  { id: 'saude', label: 'Saúde', icon: '💊' },
  { id: 'educacao', label: 'Educação', icon: '📚' },
];

const BAIRROS = [
  'Tambaú',
  'Manaíra',
  'Centro',
  'Cabo Branco',
  'Bessa',
  'Altiplano',
  'Bancários',
  'Valentina',
];

const ESTABLISHMENTS = [
  {
    id: 1,
    name: 'Restaurante do Mar',
    slug: 'restaurante-do-mar',
    category: 'restaurantes',
    categoryLabel: 'Frutos do mar',
    description:
      'O melhor restaurante de frutos do mar de João Pessoa, com vista para o mar e pratos frescos todos os dias.',
    address: 'Av. Cabo Branco, 1200 — Tambaú',
    bairro: 'Tambaú',
    distance: 0.3,
    phone: '(83) 99999-0001',
    whatsapp: '5583999990001',
    email: 'contato@restaurantedomar.com.br',
    site: 'https://restaurantedomar.com.br',
    instagram: '@restaurantedomar',
    rating: 4.8,
    reviews: 127,
    plan: 'premium',
    open: true,
    openUntil: '23h',
    openAt: null,
    tags: ['Cardápio online', 'Reserva', 'WhatsApp'],
    hours: {
      Seg: '11h–23h',
      Ter: '11h–23h',
      Qua: '11h–23h',
      Qui: '11h–23h',
      Sex: '11h–00h',
      Sáb: '11h–00h',
      Dom: '11h–22h',
    },
    boosted: true,
    lat: -7.1195,
    lng: -34.845,
    menu: [
      { name: 'Moqueca de Camarão', desc: 'Serve 2 · arroz', price: 89 },
      { name: 'Peixe na Brasa', desc: 'Serve 1 · legumes', price: 54 },
      { name: 'Polvo ao Alho', desc: 'Entrada 300g', price: 42 },
      { name: 'Tainha Recheada', desc: 'Serve 2 · arroz e pirão', price: 78 },
    ],
    photos: 12,
  },
  {
    id: 2,
    name: 'Sabor Natural',
    slug: 'sabor-natural',
    category: 'restaurantes',
    categoryLabel: 'Comida saudável',
    description:
      'Restaurante vegano e vegetariano com ingredientes orgânicos e pratos criativos.',
    address: 'R. Aprígio Veloso, 580 — Tambaú',
    bairro: 'Tambaú',
    distance: 0.6,
    phone: '(83) 99999-0002',
    whatsapp: '5583999990002',
    email: '',
    site: '',
    instagram: '@sabornatural_jp',
    rating: 4.5,
    reviews: 89,
    plan: 'premium',
    open: true,
    openUntil: '21h',
    openAt: null,
    tags: ['Vegano', 'Delivery'],
    hours: {
      Seg: '11h–21h',
      Ter: '11h–21h',
      Qua: '11h–21h',
      Qui: '11h–21h',
      Sex: '11h–21h',
      Sáb: '12h–20h',
      Dom: 'Fechado',
    },
    boosted: false,
    lat: -7.122,
    lng: -34.843,
    menu: [
      { name: 'Bowl Tropical', desc: 'Quinoa e frutas', price: 32 },
      { name: 'Wrap Vegano', desc: 'Grão de bico e legumes', price: 27 },
      { name: 'Suco Detox', desc: 'Couve e abacaxi', price: 14 },
    ],
    photos: 8,
  },
  {
    id: 3,
    name: 'Peixaria do Zé',
    slug: 'peixaria-do-ze',
    category: 'restaurantes',
    categoryLabel: 'Peixes e frutos',
    description: 'Peixaria tradicional com peixes frescos direto do pescador.',
    address: 'R. das Trincheiras, 210 — Tambaú',
    bairro: 'Tambaú',
    distance: 1.1,
    phone: '(83) 99999-0003',
    whatsapp: '5583999990003',
    email: '',
    site: '',
    instagram: '',
    rating: 4.2,
    reviews: 41,
    plan: 'essencial',
    open: false,
    openUntil: null,
    openAt: '11h',
    tags: ['Para viagem'],
    hours: {
      Seg: 'Fechado',
      Ter: '11h–20h',
      Qua: '11h–20h',
      Qui: '11h–20h',
      Sex: '11h–22h',
      Sáb: '10h–22h',
      Dom: '10h–18h',
    },
    boosted: false,
    lat: -7.124,
    lng: -34.847,
    menu: [],
    photos: 3,
  },
  {
    id: 4,
    name: 'Cantinho da Vovó',
    slug: 'cantinho-da-vovo',
    category: 'restaurantes',
    categoryLabel: 'Comida caseira',
    description:
      'Comida caseira feita com amor e receitas tradicionais da vovó.',
    address: 'R. Minas Gerais, 45 — Tambaú',
    bairro: 'Tambaú',
    distance: 1.4,
    phone: '(83) 99999-0004',
    whatsapp: '5583999990004',
    email: '',
    site: '',
    instagram: '',
    rating: 3.9,
    reviews: 18,
    plan: 'gratis',
    open: true,
    openUntil: '15h',
    openAt: null,
    tags: [],
    hours: {
      Seg: '11h–15h',
      Ter: '11h–15h',
      Qua: '11h–15h',
      Qui: '11h–15h',
      Sex: '11h–15h',
      Sáb: 'Fechado',
      Dom: 'Fechado',
    },
    boosted: false,
    lat: -7.126,
    lng: -34.841,
    menu: [],
    photos: 1,
  },
  {
    id: 5,
    name: 'Bar da Orla',
    slug: 'bar-da-orla',
    category: 'bares',
    categoryLabel: 'Bar & Petisco',
    description:
      'O melhor bar da orla de Tambaú. Petiscos frescos e drinks especiais.',
    address: 'Av. Tambaú, 800 — Tambaú',
    bairro: 'Tambaú',
    distance: 0.5,
    phone: '(83) 99999-0005',
    whatsapp: '5583999990005',
    email: '',
    site: '',
    instagram: '@bardaorla',
    rating: 4.6,
    reviews: 203,
    plan: 'premium',
    open: true,
    openUntil: '01h',
    openAt: null,
    tags: ['Happy hour', 'Live music'],
    hours: {
      Seg: 'Fechado',
      Ter: '17h–00h',
      Qua: '17h–00h',
      Qui: '17h–01h',
      Sex: '17h–02h',
      Sáb: '15h–02h',
      Dom: '15h–00h',
    },
    boosted: false,
    lat: -7.118,
    lng: -34.846,
    menu: [
      { name: 'Porção de Camarão', desc: '500g alho e óleo', price: 49 },
      { name: 'Isca de Peixe', desc: '400g molho tártaro', price: 38 },
      { name: 'Chopp 600ml', desc: 'Brahma ou Heineken', price: 14 },
    ],
    photos: 15,
  },
  {
    id: 6,
    name: 'Clínica Saúde JP',
    slug: 'clinica-saude-jp',
    category: 'medicos',
    categoryLabel: 'Clínica geral',
    description:
      'Clínica multidisciplinar com médicos especializados em diversas áreas.',
    address: 'Av. Epitácio Pessoa, 2400 — Manaíra',
    bairro: 'Manaíra',
    distance: 1.8,
    phone: '(83) 3333-0001',
    whatsapp: '5583933330001',
    email: 'agendamento@saudejp.com.br',
    site: 'https://saudejp.com.br',
    instagram: '@clinicasaudejp',
    rating: 4.7,
    reviews: 312,
    plan: 'premium',
    open: true,
    openUntil: '18h',
    openAt: null,
    tags: ['Agendamento online', 'Planos de saúde'],
    hours: {
      Seg: '07h–18h',
      Ter: '07h–18h',
      Qua: '07h–18h',
      Qui: '07h–18h',
      Sex: '07h–17h',
      Sáb: '08h–12h',
      Dom: 'Fechado',
    },
    boosted: false,
    lat: -7.115,
    lng: -34.839,
    menu: [],
    photos: 6,
  },
];

const ANALYTICS = {
  views: [120, 145, 132, 178, 162, 210, 190],
  days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  totalViews: 1240,
  whatsappClicks: 87,
  menuClicks: 342,
  viewsDelta: 18,
  whatsappDelta: 9,
  menuDelta: 22,
};

const PIN_POSITIONS = [
  { id: 1, x: 38, y: 32 },
  { id: 2, x: 62, y: 42 },
  { id: 3, x: 28, y: 58 },
  { id: 4, x: 50, y: 72 },
  { id: 5, x: 74, y: 30 },
  { id: 6, x: 82, y: 62 },
];

const CAT_ICONS = {
  restaurantes: '🍽️',
  bares: '🍺',
  medicos: '🩺',
  comercio: '🛍️',
  atracoes: '🏖️',
  servicos: '✂️',
  saude: '💊',
  educacao: '📚',
};

const REVIEWS_MOCK = [
  {
    user: 'Maria S.',
    rating: 5,
    text: 'Melhor restaurante de frutos do mar que já fui em JP! Recomendo muito.',
  },
  {
    user: 'João P.',
    rating: 4,
    text: 'Comida excelente, atendimento ótimo. Só o preço é um pouco salgado.',
  },
  {
    user: 'Ana L.',
    rating: 5,
    text: 'Ambiente incrível, vista para o mar. Peixe fresquíssimo!',
  },
];

// ============================================================
// SHARED COMPONENTS
// ============================================================
function Stars({ rating, size = 13 }) {
  return (
    <span style={{ color: '#BA7517', fontSize: size, letterSpacing: 1 }}>
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
    </span>
  );
}

function BottomNav({ active, onNavigate }) {
  const items = [
    { id: 'home', icon: '⌂', label: 'Início' },
    { id: 'search', icon: '⌕', label: 'Buscar' },
    { id: 'map', icon: '◎', label: 'Mapa' },
    { id: 'saved', icon: '♡', label: 'Salvos' },
    { id: 'profile', icon: '◯', label: 'Perfil' },
  ];
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        padding: '10px 0 14px',
      }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: active === item.id ? 'var(--green)' : 'var(--text-muted)',
            fontSize: 10,
            fontFamily: 'var(--font)',
          }}
        >
          <span style={{ fontSize: 20 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  );
}

// ============================================================
// SCREEN: HOME
// ============================================================
function HomeScreen({ onNavigate, onEstablishment }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const highlights = ESTABLISHMENTS.filter((e) => e.plan === 'premium').slice(
    0,
    4
  );
  const nearby = ESTABLISHMENTS.slice(0, 3);

  return (
    <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-page)' }}>
      <div
        style={{
          background: 'var(--green)',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: '#fff',
              fontFamily: 'Georgia, serif',
            }}
          >
            📍 JP Finder
          </div>
          <div
            style={{
              fontSize: 11,
              color: '#9FE1CB',
              marginTop: 1,
              fontFamily: 'var(--font)',
            }}
          >
            João Pessoa, PB
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
          <span style={{ fontSize: 20, cursor: 'pointer' }}>👤</span>
        </div>
      </div>

      <div style={{ background: 'var(--green)', padding: '0 16px 20px' }}>
        <button
          onClick={() => onNavigate('search')}
          style={{
            width: '100%',
            background: '#fff',
            border: 'none',
            borderRadius: 10,
            height: 42,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 14px',
            cursor: 'pointer',
            boxSizing: 'border-box',
          }}
        >
          <span style={{ fontSize: 16, color: '#888' }}>🔍</span>
          <span
            style={{ fontSize: 14, color: '#aaa', fontFamily: 'var(--font)' }}
          >
            Buscar estabelecimento ou categoria...
          </span>
        </button>
      </div>

      <div
        style={{
          background: 'var(--bg)',
          padding: '14px 16px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text)',
            marginBottom: 10,
            fontFamily: 'var(--font)',
          }}
        >
          Categorias
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 4,
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                onNavigate('results', { category: cat.id });
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 12px',
                borderRadius: 20,
                border: '1px solid',
                borderColor:
                  activeCategory === cat.id ? 'var(--green)' : 'var(--border)',
                background: activeCategory === cat.id ? '#E1F5EE' : 'var(--bg)',
                color:
                  activeCategory === cat.id ? '#085041' : 'var(--text-muted)',
                fontSize: 12,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font)',
                fontWeight: activeCategory === cat.id ? 600 : 400,
              }}
            >
              <span>{cat.icon}</span> {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--text)',
              fontFamily: 'var(--font)',
            }}
          >
            ⭐ Destaques
          </span>
          <button
            onClick={() => onNavigate('results')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--green)',
              fontSize: 12,
              cursor: 'pointer',
              fontFamily: 'var(--font)',
            }}
          >
            Ver todos
          </button>
        </div>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
        >
          {highlights.map((est) => (
            <button
              key={est.id}
              onClick={() => onEstablishment(est)}
              style={{
                border: '2px solid var(--green)',
                borderRadius: 12,
                overflow: 'hidden',
                background: 'var(--bg)',
                cursor: 'pointer',
                textAlign: 'left',
                padding: 0,
              }}
            >
              <div
                style={{
                  height: 70,
                  background: '#E1F5EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <span style={{ fontSize: 28 }}>{CAT_ICONS[est.category]}</span>
                <span
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    background: '#EF9F27',
                    color: '#412402',
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '2px 6px',
                    borderRadius: 8,
                    fontFamily: 'var(--font)',
                  }}
                >
                  Destaque
                </span>
              </div>
              <div style={{ padding: '8px 10px' }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text)',
                    fontFamily: 'var(--font)',
                    marginBottom: 2,
                  }}
                >
                  {est.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Stars rating={est.rating} size={11} />
                  <span
                    style={{
                      fontSize: 10,
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font)',
                    }}
                  >
                    {est.rating}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--text)',
              fontFamily: 'var(--font)',
            }}
          >
            📍 Próximos a você
          </span>
          <button
            onClick={() => onNavigate('map')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--green)',
              fontSize: 12,
              cursor: 'pointer',
              fontFamily: 'var(--font)',
            }}
          >
            Ver mapa
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {nearby.map((est) => (
            <button
              key={est.id}
              onClick={() => onEstablishment(est)}
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: '#E1F5EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: 22,
                }}
              >
                {CAT_ICONS[est.category]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text)',
                    fontFamily: 'var(--font)',
                    marginBottom: 2,
                  }}
                >
                  {est.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                  }}
                >
                  {est.categoryLabel} · {est.bairro}
                </div>
              </div>
              {est.open ? (
                <span
                  style={{
                    fontSize: 11,
                    color: 'var(--green)',
                    fontWeight: 600,
                    fontFamily: 'var(--font)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Aberto
                </span>
              ) : (
                <span
                  style={{
                    fontSize: 11,
                    color: '#888',
                    fontFamily: 'var(--font)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Fechado
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SCREEN: ESTABLISHMENT
// ============================================================
const TABS = ['Início', 'Cardápio', 'Fotos', 'Avaliações', 'Contato'];

function EstablishmentScreen({ establishment: est, onBack }) {
  const [tab, setTab] = useState('Início');
  const [saved, setSaved] = useState(false);
  if (!est) return null;

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        background: 'var(--bg-page)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 20,
            cursor: 'pointer',
          }}
        >
          ←
        </button>
        <span
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--text)',
            fontFamily: 'var(--font)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {est.name}
        </span>
        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: 18,
            cursor: 'pointer',
          }}
        >
          ↗
        </button>
        <button
          onClick={() => setSaved((s) => !s)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 20,
            cursor: 'pointer',
            color: saved ? '#E24B4A' : 'var(--text-muted)',
          }}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      <div
        style={{
          height: 140,
          background: '#E1F5EE',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <span style={{ fontSize: 56 }}>{CAT_ICONS[est.category] || '📍'}</span>
        {est.plan === 'premium' && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: 'var(--green)',
              color: '#E1F5EE',
              fontSize: 11,
              fontWeight: 600,
              padding: '3px 10px',
              borderRadius: 10,
              fontFamily: 'var(--font)',
            }}
          >
            ★ Premium
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            bottom: -22,
            left: 14,
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'var(--bg)',
            border: '2px solid var(--bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
        >
          {CAT_ICONS[est.category] || '📍'}
        </div>
      </div>

      <div
        style={{
          background: 'var(--bg)',
          padding: '30px 14px 14px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: 4,
            fontFamily: 'Georgia, serif',
          }}
        >
          {est.name}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexWrap: 'wrap',
            marginBottom: 12,
          }}
        >
          <Stars rating={est.rating} />
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              fontFamily: 'var(--font)',
            }}
          >
            {est.rating} ({est.reviews})
          </span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              fontFamily: 'var(--font)',
            }}
          >
            {est.categoryLabel}
          </span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span
            style={{
              fontSize: 12,
              color: est.open ? 'var(--green)' : '#888',
              fontWeight: 600,
              fontFamily: 'var(--font)',
            }}
          >
            {est.open
              ? `● Aberto até ${est.openUntil}`
              : `Fechado · abre ${est.openAt}`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href={`https://wa.me/${est.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            style={{
              flex: 1,
              background: '#E1F5EE',
              color: '#085041',
              border: 'none',
              borderRadius: 8,
              padding: '9px 12px',
              fontSize: 13,
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              textDecoration: 'none',
              fontFamily: 'var(--font)',
            }}
          >
            📲 Chamar no WhatsApp
          </a>
          <a
            href={`https://maps.google.com/?q=${est.lat},${est.lng}`}
            target="_blank"
            rel="noreferrer"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '9px 12px',
              fontSize: 13,
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontFamily: 'var(--font)',
            }}
          >
            📍
          </a>
          <a
            href={`tel:${est.phone}`}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '9px 12px',
              fontSize: 13,
              color: 'var(--text-muted)',
              textDecoration: 'none',
            }}
          >
            📞
          </a>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          overflowX: 'auto',
        }}
      >
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: '0 0 auto',
              padding: '10px 14px',
              background: 'none',
              border: 'none',
              borderBottom:
                tab === t ? '2px solid var(--green)' : '2px solid transparent',
              color: tab === t ? 'var(--green)' : 'var(--text-muted)',
              fontSize: 12,
              fontWeight: tab === t ? 600 : 400,
              cursor: 'pointer',
              fontFamily: 'var(--font)',
              whiteSpace: 'nowrap',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: 14, flex: 1 }}>
        {tab === 'Início' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p
              style={{
                fontSize: 13,
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                margin: 0,
                fontFamily: 'var(--font)',
              }}
            >
              {est.description}
            </p>
            <div
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '10px 12px',
                  borderBottom: '1px solid var(--border)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text)',
                  fontFamily: 'var(--font)',
                }}
              >
                📋 Informações
              </div>
              {[
                ['📍', est.address],
                ...Object.entries(est.hours).map(([d, h]) => [
                  '🗓️',
                  `${d}: ${h}`,
                ]),
                est.site && ['🌐', est.site],
                est.instagram && ['📸', est.instagram],
              ]
                .filter(Boolean)
                .map((row, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      padding: '7px 12px',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <span style={{ fontSize: 14, flexShrink: 0 }}>
                      {row[0]}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font)',
                        wordBreak: 'break-word',
                      }}
                    >
                      {row[1]}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
        {tab === 'Cardápio' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {est.menu.length === 0 ? (
              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: 13,
                  fontFamily: 'var(--font)',
                }}
              >
                Cardápio não disponível neste plano.
              </p>
            ) : (
              est.menu.map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--surface)',
                    borderRadius: 10,
                    padding: '10px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--text)',
                        fontFamily: 'var(--font)',
                        marginBottom: 2,
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font)',
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--green)',
                      fontFamily: 'var(--font)',
                      whiteSpace: 'nowrap',
                      marginLeft: 12,
                    }}
                  >
                    R$ {item.price}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
        {tab === 'Fotos' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 6,
            }}
          >
            {Array.from({ length: est.photos }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: 90,
                  background: `hsl(${150 + i * 20},30%,${85 - i * 2}%)`,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                }}
              >
                🏞️
              </div>
            ))}
            {est.photos === 0 && (
              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: 13,
                  fontFamily: 'var(--font)',
                  gridColumn: '1/-1',
                }}
              >
                Sem fotos cadastradas.
              </p>
            )}
          </div>
        )}
        {tab === 'Avaliações' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px',
                background: 'var(--surface)',
                borderRadius: 12,
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 700,
                  color: 'var(--green)',
                  fontFamily: 'Georgia, serif',
                }}
              >
                {est.rating}
              </div>
              <div>
                <Stars rating={est.rating} size={16} />
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                    marginTop: 2,
                  }}
                >
                  {est.reviews} avaliações
                </div>
              </div>
            </div>
            {REVIEWS_MOCK.map((r, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '10px 12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: 'var(--text)',
                      fontFamily: 'var(--font)',
                    }}
                  >
                    {r.user}
                  </span>
                  <Stars rating={r.rating} size={12} />
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    margin: 0,
                    lineHeight: 1.5,
                    fontFamily: 'var(--font)',
                  }}
                >
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        )}
        {tab === 'Contato' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              est.phone && ['📞', est.phone, `tel:${est.phone}`],
              est.whatsapp && [
                '📲',
                'WhatsApp',
                `https://wa.me/${est.whatsapp}`,
              ],
              est.email && ['✉️', est.email, `mailto:${est.email}`],
              est.site && ['🌐', est.site, est.site],
              est.instagram && ['📸', est.instagram, null],
            ]
              .filter(Boolean)
              .map((row, i) =>
                row[2] ? (
                  <a
                    key={i}
                    href={row[2]}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 12px',
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      textDecoration: 'none',
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{row[0]}</span>
                    <span
                      style={{
                        fontSize: 13,
                        color: 'var(--green)',
                        fontFamily: 'var(--font)',
                      }}
                    >
                      {row[1]}
                    </span>
                  </a>
                ) : (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 12px',
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{row[0]}</span>
                    <span
                      style={{
                        fontSize: 13,
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font)',
                      }}
                    >
                      {row[1]}
                    </span>
                  </div>
                )
              )}
            <a
              href={`https://wa.me/${est.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              style={{
                width: '100%',
                background: '#E1F5EE',
                color: '#085041',
                border: 'none',
                borderRadius: 8,
                padding: '11px',
                fontSize: 14,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                textDecoration: 'none',
                boxSizing: 'border-box',
                fontFamily: 'var(--font)',
              }}
            >
              📲 Chamar no WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// SCREEN: DASHBOARD
// ============================================================
function DashboardScreen() {
  const est = ESTABLISHMENTS[0];
  const maxBar = Math.max(...ANALYTICS.views);
  return (
    <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-page)' }}>
      <div
        style={{
          background: 'var(--green)',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: '#fff',
              fontFamily: 'Georgia, serif',
            }}
          >
            {est.name}
          </div>
          <div
            style={{
              fontSize: 11,
              color: '#9FE1CB',
              marginTop: 2,
              fontFamily: 'var(--font)',
            }}
          >
            Painel de desempenho · Junho 2025
          </div>
        </div>
        <span
          style={{
            background: '#EF9F27',
            color: '#412402',
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 12,
            fontFamily: 'var(--font)',
          }}
        >
          ★ Premium
        </span>
      </div>

      <div
        style={{
          padding: '14px 14px 0',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
        }}
      >
        {[
          {
            label: 'Visualizações',
            value: ANALYTICS.totalViews.toLocaleString(),
            delta: ANALYTICS.viewsDelta,
            icon: '👁️',
          },
          {
            label: 'WhatsApp',
            value: ANALYTICS.whatsappClicks,
            delta: ANALYTICS.whatsappDelta,
            icon: '📲',
          },
          {
            label: 'Cardápio',
            value: ANALYTICS.menuClicks,
            delta: ANALYTICS.menuDelta,
            icon: '📋',
          },
        ].map((m) => (
          <div
            key={m.label}
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: '10px 8px',
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 4 }}>{m.icon}</div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--text-muted)',
                fontFamily: 'var(--font)',
                marginBottom: 2,
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: 'var(--text)',
                fontFamily: 'Georgia, serif',
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontSize: 11,
                color: '#0F6E56',
                fontFamily: 'var(--font)',
                marginTop: 2,
              }}
            >
              ↑ +{m.delta}%
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          margin: '12px 14px 0',
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '12px 14px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text)',
              fontFamily: 'var(--font)',
            }}
          >
            Acessos — últimos 7 dias
          </span>
          <span
            style={{
              fontSize: 12,
              color: 'var(--green)',
              fontFamily: 'var(--font)',
              cursor: 'pointer',
            }}
          >
            Ver relatório
          </span>
        </div>
        <div
          style={{
            padding: '14px 14px 8px',
            display: 'flex',
            alignItems: 'flex-end',
            gap: 6,
            height: 100,
          }}
        >
          {ANALYTICS.views.map((v, i) => {
            const h = Math.round((v / maxBar) * 68);
            const isWE = i >= 5;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: h,
                    borderRadius: '4px 4px 0 0',
                    background: isWE ? '#EF9F27' : 'var(--green)',
                    opacity: 0.85,
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                  }}
                >
                  {ANALYTICS.days[i]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          margin: '12px 14px 0',
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '12px 14px',
            borderBottom: '1px solid var(--border)',
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text)',
            fontFamily: 'var(--font)',
          }}
        >
          Gerenciar perfil
        </div>
        {[
          {
            icon: '✏️',
            title: 'Editar informações',
            sub: 'Nome, endereço, horários',
          },
          {
            icon: '🍽️',
            title: 'Atualizar cardápio',
            sub: 'Adicionar ou remover itens',
          },
          {
            icon: '📷',
            title: 'Gerenciar fotos',
            sub: 'Até 20 fotos no plano Premium',
          },
          {
            icon: '📢',
            title: 'Tráfego pago',
            sub: 'Impulsionar página agora',
          },
        ].map((item, i, arr) => (
          <button
            key={item.title}
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              borderBottom:
                i < arr.length - 1 ? '1px solid var(--border)' : 'none',
              padding: '11px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'var(--surface)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                flexShrink: 0,
              }}
            >
              {item.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text)',
                  fontFamily: 'var(--font)',
                  marginBottom: 2,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font)',
                }}
              >
                {item.sub}
              </div>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>›</span>
          </button>
        ))}
      </div>

      <div
        style={{
          margin: '12px 14px 14px',
          background: '#E1F5EE',
          border: '1px solid #5DCAA5',
          borderLeft: '4px solid var(--green)',
          borderRadius: 12,
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#085041',
              fontFamily: 'var(--font)',
              marginBottom: 2,
            }}
          >
            Quer mais resultados?
          </div>
          <div
            style={{
              fontSize: 11,
              color: '#0F6E56',
              fontFamily: 'var(--font)',
            }}
          >
            Adicione tráfego pago a partir de R$ 49/semana
          </div>
        </div>
        <button
          style={{
            background: 'var(--green)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '8px 12px',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font)',
            whiteSpace: 'nowrap',
          }}
        >
          Impulsionar
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          background: 'var(--bg)',
          borderTop: '1px solid var(--border)',
          justifyContent: 'space-around',
          padding: '10px 0 14px',
        }}
      >
        {[
          { icon: '📊', label: 'Painel', active: true },
          { icon: '🏪', label: 'Perfil' },
          { icon: '📢', label: 'Anúncios' },
          { icon: '⚙️', label: 'Config.' },
        ].map((item) => (
          <button
            key={item.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: item.active ? 'var(--green)' : 'var(--text-muted)',
              fontSize: 10,
              fontFamily: 'var(--font)',
            }}
          >
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SCREEN: SEARCH
// ============================================================
function SearchScreen({ onBack, onResults }) {
  const [query, setQuery] = useState('');
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedBairros, setSelectedBairros] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [openNow, setOpenNow] = useState(true);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [distance, setDistance] = useState('1km');
  const [sortBy, setSortBy] = useState('relevancia');

  const toggleCat = (id) =>
    setSelectedCats((s) =>
      s.includes(id) ? s.filter((c) => c !== id) : [...s, id]
    );
  const toggleBairro = (b) =>
    setSelectedBairros((s) =>
      s.includes(b) ? s.filter((x) => x !== b) : [...s, b]
    );
  const clearAll = () => {
    setSelectedCats([]);
    setSelectedBairros([]);
    setMinRating(0);
    setOpenNow(false);
    setVerifiedOnly(false);
    setDistance('1km');
    setSortBy('relevancia');
  };
  const activeCount =
    selectedCats.length +
    selectedBairros.length +
    (openNow ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (minRating > 0 ? 1 : 0);
  const resultCount = Math.max(
    4,
    34 -
      selectedCats.length * 3 -
      (verifiedOnly ? 10 : 0) -
      Math.max(0, minRating - 3) * 5
  );

  const Pill = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      style={{
        border: '1px solid',
        borderRadius: 20,
        padding: '5px 12px',
        fontSize: 12,
        cursor: 'pointer',
        fontFamily: 'var(--font)',
        borderColor: active ? 'var(--green)' : 'var(--border)',
        background: active ? '#E1F5EE' : 'var(--bg)',
        color: active ? '#085041' : 'var(--text-muted)',
        fontWeight: active ? 600 : 400,
      }}
    >
      {children}
    </button>
  );

  const Toggle = ({ label, sub, value, onChange }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 13,
            color: 'var(--text)',
            fontFamily: 'var(--font)',
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            fontFamily: 'var(--font)',
            marginTop: 2,
          }}
        >
          {sub}
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{
          width: 40,
          height: 22,
          borderRadius: 11,
          background: value ? 'var(--green)' : 'var(--border)',
          border: 'none',
          cursor: 'pointer',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 3,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#fff',
            left: value ? 'calc(100% - 19px)' : 3,
          }}
        />
      </button>
    </div>
  );

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-page)',
      }}
    >
      <div
        style={{
          background: 'var(--green)',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 20,
            color: '#9FE1CB',
            cursor: 'pointer',
          }}
        >
          ←
        </button>
        <div
          style={{
            flex: 1,
            background: '#fff',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '0 10px',
            height: 36,
          }}
        >
          <span style={{ color: '#888' }}>🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar estabelecimento..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: 13,
              fontFamily: 'var(--font)',
              background: 'transparent',
              color: '#333',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{
                background: 'none',
                border: 'none',
                fontSize: 14,
                color: '#888',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {[
          {
            title: 'Categoria',
            content: (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {CATEGORIES.map((cat) => (
                  <Pill
                    key={cat.id}
                    active={selectedCats.includes(cat.id)}
                    onClick={() => toggleCat(cat.id)}
                  >
                    {cat.icon} {cat.label}
                  </Pill>
                ))}
              </div>
            ),
          },
          {
            title: 'Bairro',
            content: (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {BAIRROS.slice(0, 6).map((b) => (
                  <Pill
                    key={b}
                    active={selectedBairros.includes(b)}
                    onClick={() => toggleBairro(b)}
                  >
                    {b}
                  </Pill>
                ))}
                <Pill active={false} onClick={() => {}}>
                  + Ver todos
                </Pill>
              </div>
            ),
          },
          {
            title: 'Avaliação mínima',
            content: (
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setMinRating(minRating === s ? 0 : s)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: 22,
                      cursor: 'pointer',
                      color: s <= minRating ? '#BA7517' : 'var(--border)',
                      padding: '2px 1px',
                    }}
                  >
                    ★
                  </button>
                ))}
                {minRating > 0 && (
                  <span
                    style={{
                      fontSize: 12,
                      color: '#BA7517',
                      marginLeft: 4,
                      fontFamily: 'var(--font)',
                    }}
                  >
                    {minRating}+ estrelas
                  </span>
                )}
              </div>
            ),
          },
          {
            title: 'Opções',
            content: (
              <>
                <Toggle
                  label="Aberto agora"
                  sub="Mostra só quem está funcionando"
                  value={openNow}
                  onChange={setOpenNow}
                />
                <Toggle
                  label="Verificados"
                  sub="Só estabelecimentos com selo"
                  value={verifiedOnly}
                  onChange={setVerifiedOnly}
                />
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      color: 'var(--text)',
                      fontFamily: 'var(--font)',
                      marginBottom: 8,
                    }}
                  >
                    Distância máxima
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['500m', '1km', '3km', '5km+'].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDistance(d)}
                        style={{
                          flex: 1,
                          border: '1px solid',
                          padding: '7px 4px',
                          borderRadius: 8,
                          fontSize: 12,
                          cursor: 'pointer',
                          fontFamily: 'var(--font)',
                          borderColor:
                            distance === d ? 'var(--green)' : 'var(--border)',
                          background: distance === d ? '#E1F5EE' : 'var(--bg)',
                          color:
                            distance === d ? '#085041' : 'var(--text-muted)',
                          fontWeight: distance === d ? 600 : 400,
                        }}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ),
          },
          {
            title: 'Ordenar por',
            content: (
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'relevancia', label: 'Relevância' },
                  { id: 'proximos', label: 'Mais próximos' },
                  { id: 'avaliados', label: 'Melhor avaliados' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSortBy(opt.id)}
                    style={{
                      flex: 1,
                      border: '1px solid',
                      padding: '7px 4px',
                      borderRadius: 8,
                      fontSize: 12,
                      cursor: 'pointer',
                      fontFamily: 'var(--font)',
                      borderColor:
                        sortBy === opt.id ? 'var(--green)' : 'var(--border)',
                      background: sortBy === opt.id ? '#E1F5EE' : 'var(--bg)',
                      color:
                        sortBy === opt.id ? '#085041' : 'var(--text-muted)',
                      fontWeight: sortBy === opt.id ? 600 : 400,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ),
            last: true,
          },
        ].map((sec) => (
          <div
            key={sec.title}
            style={{
              background: 'var(--bg)',
              padding: '12px 14px',
              borderBottom: sec.last ? 'none' : '1px solid var(--border)',
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginBottom: 10,
                fontFamily: 'var(--font)',
              }}
            >
              {sec.title}
            </div>
            {sec.content}
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'var(--bg)',
          borderTop: '1px solid var(--border)',
          padding: '12px 14px',
          display: 'flex',
          gap: 8,
        }}
      >
        <button
          onClick={clearAll}
          style={{
            flex: 1,
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: 10,
            fontSize: 13,
            color: 'var(--text-muted)',
            background: 'var(--bg)',
            cursor: 'pointer',
            fontFamily: 'var(--font)',
          }}
        >
          Limpar {activeCount > 0 && `(${activeCount})`}
        </button>
        <button
          onClick={() =>
            onResults({
              cats: selectedCats,
              bairros: selectedBairros,
              minRating,
              openNow,
              verifiedOnly,
              distance,
              sortBy,
            })
          }
          style={{
            flex: 2,
            background: 'var(--green)',
            border: 'none',
            borderRadius: 8,
            padding: 10,
            fontSize: 13,
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font)',
          }}
        >
          Ver {resultCount} resultados
        </button>
      </div>
    </div>
  );
}

// ============================================================
// SCREEN: RESULTS
// ============================================================
function ResultsScreen({ filters = {}, onBack, onEstablishment, onMap }) {
  const [activeCategory, setActiveCategory] = useState(
    filters.cats?.[0] || null
  );

  const filtered = ESTABLISHMENTS.filter((e) => {
    if (activeCategory && e.category !== activeCategory) return false;
    if (filters.openNow && !e.open) return false;
    if (filters.verifiedOnly && e.plan !== 'premium') return false;
    if (filters.minRating && e.rating < filters.minRating) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (filters.sortBy === 'proximos') return a.distance - b.distance;
    if (filters.sortBy === 'avaliados') return b.rating - a.rating;
    if (a.boosted && !b.boosted) return -1;
    if (!a.boosted && b.boosted) return 1;
    return (
      { premium: 0, essencial: 1, gratis: 2 }[a.plan] -
      { premium: 0, essencial: 1, gratis: 2 }[b.plan]
    );
  });

  const catBtn = (active) => ({
    border: '1px solid',
    borderRadius: 20,
    padding: '4px 11px',
    fontSize: 12,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    fontFamily: 'var(--font)',
    borderColor: active ? 'var(--green)' : 'var(--border)',
    background: active ? '#E1F5EE' : 'var(--bg)',
    color: active ? '#085041' : 'var(--text-muted)',
    fontWeight: active ? 600 : 400,
  });

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-page)',
      }}
    >
      <div
        style={{
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          padding: '10px 14px',
        }}
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <button
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 20,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ←
          </button>
          <div
            style={{
              flex: 1,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '0 10px',
              height: 34,
            }}
          >
            <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>🔍</span>
            <span
              style={{
                fontSize: 13,
                color: 'var(--text)',
                fontFamily: 'var(--font)',
              }}
            >
              {activeCategory
                ? CATEGORIES.find((c) => c.id === activeCategory)?.label
                : 'Todos'}
            </span>
          </div>
          <button
            onClick={onBack}
            style={{
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '0 10px',
              height: 34,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              color: 'var(--text-muted)',
              background: 'var(--bg)',
              cursor: 'pointer',
              fontFamily: 'var(--font)',
            }}
          >
            ⚙️ Filtros
          </button>
        </div>
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto' }}>
          <button
            onClick={() => setActiveCategory(null)}
            style={catBtn(!activeCategory)}
          >
            Todos
          </button>
          {CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setActiveCategory(cat.id === activeCategory ? null : cat.id)
              }
              style={catBtn(activeCategory === cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          background: 'var(--surface)',
          padding: '7px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <span
          style={{
            fontSize: 12,
            color: 'var(--text-muted)',
            fontFamily: 'var(--font)',
          }}
        >
          {sorted.length} resultados encontrados
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            style={{
              border: '1px solid var(--green)',
              borderRadius: 6,
              padding: '3px 8px',
              fontSize: 16,
              cursor: 'pointer',
              background: 'var(--green)',
              color: '#fff',
            }}
          >
            ≡
          </button>
          <button
            onClick={onMap}
            style={{
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '3px 8px',
              fontSize: 16,
              cursor: 'pointer',
              background: 'var(--bg)',
              color: 'var(--text-muted)',
            }}
          >
            ◎
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {sorted.some((e) => e.boosted) && (
          <div
            style={{
              background: '#FAEEDA',
              borderLeft: '3px solid #EF9F27',
              borderRadius: '0 8px 8px 0',
              padding: '6px 12px',
              fontSize: 11,
              color: '#633806',
              fontFamily: 'var(--font)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            📢 Patrocinado · {sorted.find((e) => e.boosted)?.name} está
            impulsionando
          </div>
        )}
        {sorted.map((est) => (
          <button
            key={est.id}
            onClick={() => onEstablishment(est)}
            style={{
              background: 'var(--bg)',
              border:
                est.plan === 'premium'
                  ? '2px solid var(--green)'
                  : '1px solid var(--border)',
              borderRadius: 12,
              overflow: 'hidden',
              cursor: 'pointer',
              textAlign: 'left',
              padding: 0,
            }}
          >
            <div
              style={{
                height: 90,
                background:
                  est.plan === 'premium'
                    ? '#E1F5EE'
                    : est.plan === 'essencial'
                    ? '#EAF3DE'
                    : '#F1EFE8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <span style={{ fontSize: 36 }}>{CAT_ICONS[est.category]}</span>
              {est.plan === 'premium' && (
                <span
                  style={{
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    background: 'var(--green)',
                    color: '#E1F5EE',
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '2px 7px',
                    borderRadius: 10,
                    fontFamily: 'var(--font)',
                  }}
                >
                  ★ Premium
                </span>
              )}
              {est.open ? (
                <span
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    background: '#E1F5EE',
                    color: '#085041',
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '2px 7px',
                    borderRadius: 10,
                    fontFamily: 'var(--font)',
                  }}
                >
                  Aberto
                </span>
              ) : (
                <span
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    background: '#F1EFE8',
                    color: '#5F5E5A',
                    fontSize: 10,
                    padding: '2px 7px',
                    borderRadius: 10,
                    fontFamily: 'var(--font)',
                  }}
                >
                  Fechado · abre {est.openAt}
                </span>
              )}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: 'var(--text)',
                  fontFamily: 'Georgia, serif',
                  marginBottom: 4,
                }}
              >
                {est.name}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  flexWrap: 'wrap',
                  marginBottom: 8,
                }}
              >
                <Stars rating={est.rating} size={12} />
                <span
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                  }}
                >
                  {est.rating} ({est.reviews}) · {est.distance} km ·{' '}
                  {est.categoryLabel}
                </span>
              </div>
              {est.tags.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    gap: 5,
                    flexWrap: 'wrap',
                    marginBottom: 8,
                  }}
                >
                  {est.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--text-muted)',
                        fontSize: 11,
                        padding: '2px 7px',
                        borderRadius: 8,
                        fontFamily: 'var(--font)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div style={{ display: 'flex', gap: 6 }}>
                <a
                  href={`https://wa.me/${est.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    flex: 1,
                    background: '#E1F5EE',
                    color: '#085041',
                    border: 'none',
                    borderRadius: 8,
                    padding: '7px',
                    fontSize: 12,
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    textDecoration: 'none',
                    fontFamily: 'var(--font)',
                  }}
                >
                  📲 WhatsApp
                </a>
                <span
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '7px 12px',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                  }}
                >
                  Ver página
                </span>
              </div>
            </div>
          </button>
        ))}
        {sorted.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 0',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font)',
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 14 }}>Nenhum resultado encontrado</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>
              Tente ajustar os filtros
            </div>
          </div>
        )}
        {sorted.length > 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '12px 0',
              color: 'var(--green)',
              fontSize: 13,
              fontFamily: 'var(--font)',
              cursor: 'pointer',
            }}
          >
            Carregar mais resultados ↓
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// SCREEN: MAP
// ============================================================
function MapScreen({ onBack, onEstablishment }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selected, setSelected] = useState(ESTABLISHMENTS[0]);

  const filtered = activeCategory
    ? ESTABLISHMENTS.filter((e) => e.category === activeCategory)
    : ESTABLISHMENTS;
  const catBtn = (active) => ({
    border: '1px solid',
    borderRadius: 20,
    padding: '4px 11px',
    fontSize: 12,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    fontFamily: 'var(--font)',
    borderColor: active ? 'var(--green)' : 'var(--border)',
    background: active ? '#E1F5EE' : 'var(--bg)',
    color: active ? '#085041' : 'var(--text-muted)',
    fontWeight: active ? 600 : 400,
  });

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-page)',
      }}
    >
      <div
        style={{
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          padding: '10px 14px',
        }}
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <button
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 20,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ←
          </button>
          <div
            style={{
              flex: 1,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '0 10px',
              height: 34,
            }}
          >
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>🔍</span>
            <span
              style={{
                fontSize: 13,
                color: 'var(--text)',
                fontFamily: 'var(--font)',
              }}
            >
              Restaurante · Tambaú
            </span>
          </div>
          <button
            style={{
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '0 10px',
              height: 34,
              background: 'var(--bg)',
              cursor: 'pointer',
              fontSize: 16,
              color: 'var(--text-muted)',
            }}
          >
            ⚙️
          </button>
        </div>
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto' }}>
          <button
            onClick={() => setActiveCategory(null)}
            style={catBtn(!activeCategory)}
          >
            Todos
          </button>
          {CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setActiveCategory(cat.id === activeCategory ? null : cat.id)
              }
              style={catBtn(activeCategory === cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          position: 'relative',
          background: '#D3D1C7',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '35%',
            height: 16,
            background: '#B4B2A9',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '68%',
            height: 10,
            background: '#B4B2A9',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '22%',
            width: 12,
            background: '#B4B2A9',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '56%',
            width: 10,
            background: '#B4B2A9',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '82%',
            width: 10,
            background: '#B4B2A9',
          }}
        />
        {[
          { l: '3%', t: '3%', w: '17%', h: '30%' },
          { l: '25%', t: '3%', w: '29%', h: '30%' },
          { l: '59%', t: '3%', w: '21%', h: '30%' },
          { l: '3%', t: '42%', w: '17%', h: '23%' },
          { l: '25%', t: '42%', w: '29%', h: '23%' },
          { l: '59%', t: '42%', w: '21%', h: '23%' },
          { l: '3%', t: '72%', w: '17%', h: '24%' },
          { l: '25%', t: '72%', w: '29%', h: '24%' },
        ].map((b, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: b.l,
              top: b.t,
              width: b.w,
              height: b.h,
              background: '#C8C6BC',
              border: '0.5px solid #B4B2A9',
              borderRadius: 3,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '6%',
            background: '#B5D4F4',
            opacity: 0.6,
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 12,
            color: 'var(--text-muted)',
            fontFamily: 'var(--font)',
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--green)',
            }}
          />
          {filtered.length} locais
        </div>

        {PIN_POSITIONS.map((pos) => {
          const est = ESTABLISHMENTS.find((e) => e.id === pos.id);
          if (!est || (activeCategory && est.category !== activeCategory))
            return null;
          const isSel = selected?.id === est.id;
          const isP = est.plan === 'premium';
          return (
            <button
              key={est.id}
              onClick={() => setSelected(est)}
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translateX(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                zIndex: isSel ? 10 : 1,
              }}
            >
              <div
                style={{
                  width: isSel ? 38 : 32,
                  height: isSel ? 38 : 32,
                  borderRadius: '50%',
                  border: '2.5px solid white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isSel ? 16 : 14,
                  background: isSel
                    ? '#EF9F27'
                    : isP
                    ? 'var(--green)'
                    : '#888780',
                }}
              >
                {CAT_ICONS[est.category] || '📍'}
              </div>
              {(isSel || isP) && (
                <div
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    padding: '2px 6px',
                    fontSize: 10,
                    fontWeight: 600,
                    color: 'var(--text)',
                    fontFamily: 'var(--font)',
                    whiteSpace: 'nowrap',
                    maxWidth: 80,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {est.name.split(' ').slice(0, 2).join(' ')}
                </div>
              )}
            </button>
          );
        })}

        <div
          style={{
            position: 'absolute',
            left: '42%',
            top: '48%',
            transform: 'translate(-50%,-50%)',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: '#E6F1FB',
              border: '1px solid #85B7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: '#185FA5',
                border: '2px solid white',
              }}
            />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {['+', '−'].map((c) => (
            <button
              key={c}
              style={{
                width: 34,
                height: 34,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                fontSize: 18,
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <button
          style={{
            position: 'absolute',
            right: 10,
            bottom: selected ? 110 : 10,
            width: 34,
            height: 34,
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            fontSize: 18,
            color: 'var(--green)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ◎
        </button>

        {selected && (
          <button
            onClick={() => onEstablishment(selected)}
            style={{
              position: 'absolute',
              bottom: 10,
              left: 10,
              right: 50,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: '#E1F5EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                flexShrink: 0,
              }}
            >
              {CAT_ICONS[selected.category] || '📍'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--text)',
                  fontFamily: 'Georgia, serif',
                  marginBottom: 3,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {selected.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Stars rating={selected.rating} size={11} />
                <span
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font)',
                  }}
                >
                  {selected.rating} · {selected.distance} km
                </span>
              </div>
            </div>
            <div
              style={{
                background: 'var(--green)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '6px 10px',
                fontSize: 12,
                fontFamily: 'var(--font)',
                fontWeight: 500,
                flexShrink: 0,
              }}
            >
              Ver
            </div>
          </button>
        )}
      </div>

      <div
        style={{
          background: 'var(--bg)',
          borderTop: '1px solid var(--border)',
          padding: '8px 14px',
          display: 'flex',
          gap: 14,
          alignItems: 'center',
        }}
      >
        {[
          { color: 'var(--green)', label: 'Premium' },
          { color: '#EF9F27', label: 'Selecionado' },
          { color: '#888780', label: 'Básico' },
          { color: '#185FA5', label: 'Você' },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11,
              color: 'var(--text-muted)',
              fontFamily: 'var(--font)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: item.color,
                border: '1.5px solid white',
                outline: '1px solid var(--border)',
              }}
            />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
const GLOBAL_STYLES = `
  :root {
    --green: #0F6E56;
    --green-light: #E1F5EE;
    --bg: var(--color-background-primary, #fff);
    --bg-page: var(--color-background-secondary, #F5F5F3);
    --surface: var(--color-background-secondary, #F5F5F3);
    --border: var(--color-border-tertiary, rgba(0,0,0,0.12));
    --text: var(--color-text-primary, #1a1a1a);
    --text-muted: var(--color-text-secondary, #666);
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  button { font-family: var(--font); }
  ::-webkit-scrollbar { width: 0; }
`;

export default function App() {
  const [screen, setScreen] = useState('home');
  const [activeNav, setActiveNav] = useState('home');
  const [selectedEst, setSelectedEst] = useState(null);
  const [searchFilters, setSearchFilters] = useState({});
  const [history, setHistory] = useState([]);

  const push = (s) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
  };
  const pop = () => {
    if (history.length > 0) {
      setScreen(history[history.length - 1]);
      setHistory((h) => h.slice(0, -1));
    }
  };

  const navigate = (dest, extra) => {
    if (dest === 'home') {
      setScreen('home');
      setActiveNav('home');
      setHistory([]);
    } else if (dest === 'search') {
      push('search');
      setActiveNav('search');
    } else if (dest === 'map') {
      push('map');
      setActiveNav('map');
    } else if (dest === 'results') {
      setSearchFilters(extra || {});
      push('results');
    } else if (dest === 'dashboard') push('dashboard');
  };

  const openEst = (est) => {
    setSelectedEst(est);
    push('establishment');
  };

  const showNav = screen === 'home';

  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <div
        style={{
          maxWidth: 390,
          margin: '0 auto',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--bg-page)',
          overflow: 'hidden',
          border: '1px solid var(--border)',
        }}
      >
        {screen === 'home' && (
          <HomeScreen onNavigate={navigate} onEstablishment={openEst} />
        )}
        {screen === 'search' && (
          <SearchScreen
            onBack={pop}
            onResults={(f) => {
              setSearchFilters(f);
              push('results');
            }}
          />
        )}
        {screen === 'results' && (
          <ResultsScreen
            filters={searchFilters}
            onBack={pop}
            onEstablishment={openEst}
            onMap={() => push('map')}
          />
        )}
        {screen === 'map' && (
          <MapScreen onBack={pop} onEstablishment={openEst} />
        )}
        {screen === 'establishment' && (
          <EstablishmentScreen establishment={selectedEst} onBack={pop} />
        )}
        {screen === 'dashboard' && <DashboardScreen />}

        {showNav && <BottomNav active={activeNav} onNavigate={navigate} />}

        {screen === 'home' && (
          <button
            onClick={() => push('dashboard')}
            style={{
              position: 'fixed',
              bottom: 80,
              right: 16,
              background: 'var(--green)',
              color: '#fff',
              border: 'none',
              borderRadius: 20,
              padding: '8px 14px',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'var(--font)',
              zIndex: 100,
            }}
          >
            📊 Painel
          </button>
        )}
      </div>
    </>
  );
}
