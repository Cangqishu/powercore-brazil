export interface Product {
  id: string;
  name: string;
  model: string;
  capacity: string;
  voltage: string;
  maxOutput: string;
  cycleLife: number;
  weight: number;
  dimensions: string;
  price: number;
  imageUrl: string;
  description: string;
  specs: Record<string, string>;
  certifications: string[];
  category: 'residential' | 'commercial';
}

export const products: Product[] = [
  {
    id: 'hes-5',
    name: 'Sistema de Armazenamento Residencial HES-5',
    model: 'HES-5',
    capacity: '5kWh',
    voltage: '48V',
    maxOutput: '3kW',
    cycleLife: 6000,
    weight: 80,
    dimensions: '650 x 450 x 200 mm',
    price: 14999,
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20lithium%20battery%20energy%20storage%20system%20compact%20home%20device%20blue%20led%20lights%20minimalist%20design&image_size=landscape_4_3',
    description: 'Sistema compacto de armazenamento de energia residencial de 5kWh com BMS alimentado por IA. Perfeito para casas pequenas ou necessidades básicas de energia de backup.',
    specs: {
      'Tensão Nominal': '48V DC',
      'Capacidade': '5kWh',
      'Saída Máxima Contínua': '3kW',
      'Saída de Pico': '6kW',
      'Ciclos de Vida': '6000+ ciclos @ 80% DoD',
      'Temperatura de Operação': '-20°C a +60°C',
      'Classificação IP': 'IP65',
      'Peso': '80kg',
    },
    certifications: ['INMETRO', 'CE', 'IEC 62619', 'UN 38.3'],
    category: 'residential',
  },
  {
    id: 'hes-10',
    name: 'Sistema de Armazenamento Residencial HES-10',
    model: 'HES-10',
    capacity: '10kWh',
    voltage: '48V',
    maxOutput: '5kW',
    cycleLife: 6000,
    weight: 150,
    dimensions: '850 x 550 x 250 mm',
    price: 24999,
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20lithium%20battery%20energy%20storage%20system%20medium%20size%20home%20device%20blue%20led%20lights%20smart%20technology&image_size=landscape_4_3',
    description: 'O sistema de armazenamento de energia residencial mais popular de 10kWh com tecnologia BMS inteligente. Ideal para backup completo da casa e integração solar.',
    specs: {
      'Tensão Nominal': '48V DC',
      'Capacidade': '10kWh',
      'Saída Máxima Contínua': '5kW',
      'Saída de Pico': '10kW',
      'Ciclos de Vida': '6000+ ciclos @ 80% DoD',
      'Temperatura de Operação': '-20°C a +60°C',
      'Classificação IP': 'IP65',
      'Peso': '150kg',
    },
    certifications: ['INMETRO', 'CE', 'IEC 62619', 'IEC 62620', 'UN 38.3'],
    category: 'residential',
  },
  {
    id: 'hes-15',
    name: 'Sistema de Armazenamento Residencial HES-15',
    model: 'HES-15',
    capacity: '15kWh',
    voltage: '48V',
    maxOutput: '7.5kW',
    cycleLife: 6000,
    weight: 220,
    dimensions: '1000 x 600 x 300 mm',
    price: 34999,
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=large%20lithium%20battery%20energy%20storage%20system%20home%20device%20blue%20led%20lights%20advanced%20technology&image_size=landscape_4_3',
    description: 'Sistema de armazenamento de energia residencial de alta capacidade de 15kWh. Perfeito para casas grandes com alto consumo de energia e necessidades de carregamento EV.',
    specs: {
      'Tensão Nominal': '48V DC',
      'Capacidade': '15kWh',
      'Saída Máxima Contínua': '7.5kW',
      'Saída de Pico': '15kW',
      'Ciclos de Vida': '6000+ ciclos @ 80% DoD',
      'Temperatura de Operação': '-20°C a +60°C',
      'Classificação IP': 'IP65',
      'Peso': '220kg',
    },
    certifications: ['INMETRO', 'CE', 'IEC 62619', 'IEC 62620', 'UN 38.3'],
    category: 'residential',
  },
  {
    id: 'ces-20',
    name: 'Sistema de Armazenamento Comercial CES-20',
    model: 'CES-20',
    capacity: '20kWh',
    voltage: '48V',
    maxOutput: '10kW',
    cycleLife: 8000,
    weight: 280,
    dimensions: '1200 x 700 x 350 mm',
    price: 44999,
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20lithium%20battery%20energy%20storage%20system%20commercial%20device%20blue%20led%20lights%20professional%20design&image_size=landscape_4_3',
    description: 'Sistema de armazenamento de energia comercial de 20kWh com BMS de nível industrial. Ideal para empresas, corte de pico e redução de custos de demanda.',
    specs: {
      'Tensão Nominal': '48V DC',
      'Capacidade': '20kWh',
      'Saída Máxima Contínua': '10kW',
      'Saída de Pico': '20kW',
      'Ciclos de Vida': '8000+ ciclos @ 80% DoD',
      'Temperatura de Operação': '-20°C a +60°C',
      'Classificação IP': 'IP65',
      'Peso': '280kg',
    },
    certifications: ['INMETRO', 'CE', 'IEC 62619', 'IEC 62620', 'UN 38.3', 'IEEE 1547'],
    category: 'commercial',
  },
  {
    id: 'ces-50',
    name: 'Sistema de Armazenamento Comercial CES-50',
    model: 'CES-50',
    capacity: '50kWh',
    voltage: '96V',
    maxOutput: '25kW',
    cycleLife: 8000,
    weight: 600,
    dimensions: '1500 x 800 x 400 mm',
    price: 99999,
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=large%20industrial%20lithium%20battery%20energy%20storage%20system%20commercial%20rack%20mounted%20blue%20led%20lights&image_size=landscape_4_3',
    description: 'Sistema de armazenamento de energia comercial de alta capacidade de 50kWh. Projetado para empresas médias a grandes com necessidades significativas de energia.',
    specs: {
      'Tensão Nominal': '96V DC',
      'Capacidade': '50kWh',
      'Saída Máxima Contínua': '25kW',
      'Saída de Pico': '50kW',
      'Ciclos de Vida': '8000+ ciclos @ 80% DoD',
      'Temperatura de Operação': '-20°C a +60°C',
      'Classificação IP': 'IP54',
      'Peso': '600kg',
    },
    certifications: ['INMETRO', 'CE', 'IEC 62619', 'IEC 62620', 'UN 38.3', 'IEEE 1547'],
    category: 'commercial',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: 'residential' | 'commercial'): Product[] => {
  return products.filter(p => p.category === category);
};
