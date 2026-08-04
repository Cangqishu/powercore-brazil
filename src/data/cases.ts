export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  industry: string;
  description: string;
  results: string;
  imageUrl: string;
  stats: Record<string, string>;
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'São Paulo Residencial Solar + Armazenamento',
    location: 'São Paulo, SP',
    industry: 'Residencial',
    description: 'A família Silva instalou um sistema HES-10 de 10kWh com seu painel solar existente. O sistema fornece energia de backup durante os apagões e reduz significativamente sua conta de luz.',
    results: '50% de redução na conta de luz, 100% de energia de backup durante apagões, taxa de autoconsumo de 80%.',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20Brazilian%20home%20in%20Sao%20Paulo%20with%20solar%20panels%20and%20energy%20storage%20system&image_size=landscape_4_3',
    stats: {
      'Tamanho do Sistema': '10kWh',
      'Economia Anual': 'R$12,000/ano',
      'Duração do Backup': '8+ horas',
    },
  },
  {
    id: '2',
    title: 'Rio de Janeiro Comercial - Cortes de Pico',
    location: 'Rio de Janeiro, RJ',
    industry: 'Comercial',
    description: 'A XYZ Indústria implementou um sistema CES-20 de 20kWh para reduzir os custos de demanda durante os horários de pico. O BMS inteligente descarrega automaticamente durante os períodos de alta demanda.',
    results: 'R$150,000 de economia anual em custos de demanda, 40% de redução na demanda de pico, 99.9% de uptime do sistema.',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20warehouse%20in%20Brazil%20with%20commercial%20energy%20storage%20system%20blue%20LED&image_size=landscape_4_3',
    stats: {
      'Tamanho do Sistema': '20kWh',
      'Economia Anual': 'R$150,000/ano',
      'Redução de Pico': '40%',
    },
  },
  {
    id: '3',
    title: 'Belo Horizonte - Backup para Empresas',
    location: 'Belo Horizonte, MG',
    industry: 'Comercial',
    description: 'A loja de varejo ABC instalou um sistema CES-50 de 50kWh para proteger seu negócio durante os apagões frequentes. O sistema mantém os refrigeradores e sistemas de segurança funcionando.',
    results: 'Sem perda de estoque perecível, segurança contínua, 100% operacional durante apagões.',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Brazilian%20commercial%20store%20with%20energy%20storage%20backup%20system%20modern&image_size=landscape_4_3',
    stats: {
      'Tamanho do Sistema': '50kWh',
      'Duração do Backup': '24+ horas',
      'Proteção': '100%',
    },
  },
];
