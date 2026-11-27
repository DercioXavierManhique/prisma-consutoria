export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  items: string[];
  route: string;
  symbol: 'diamond' | 'concentric' | 'triangle' | 'grid';
}

export interface CommunityFeature {
  id: string;
  title: string;
  description: string;
  icon: 'messages-square' | 'users-round' | 'book-open' | 'code';
}

export interface TimeframeSeries {
  label: string;
  indexValue: string;
  indexDelta: string;
  portfolioReturn: string;
  portfolioDelta: string;
  months: string[];
  values: number[];
}

export interface PortfolioProfile {
  id: 'conservative' | 'balanced' | 'dynamic';
  name: string;
  subtitle: string;
  expectedReturn: string;
  volatility: string;
  sharpeRatio: string;
  var95: string;
  maxDrawdown: string;
  allocations: { asset: string; weight: number; riskContribution: number }[];
  curveModel: number[];
  curveBenchmark: number[];
}

export interface SectorBrief {
  id: string;
  sector: 'Economia' | 'Finanças' | 'Agricultura' | 'Energia' | 'Telecomunicações';
  title: string;
  period: string;
  horizon: string;
  summary: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  drivers: string[];
  risks: string[];
  outlook: string;
}

export interface ResearchItem {
  id: string;
  category: 'Research Papers' | 'Market Reports' | 'Data Library';
  code: string;
  title: string;
  authors: string;
  date: string;
  sector: string;
  abstract: string;
  methodology: string;
  findings: string[];
  variablesCount?: string;
}

export interface DiscussionThread {
  id: string;
  topic: 'Mercados' | 'Economia' | 'Métodos Quantitativos' | 'R & Python';
  title: string;
  author: string;
  role: string;
  timestamp: string;
  excerpt: string;
  replies: { id: string; author: string; role: string; text: string; time: string }[];
}

export interface ResearchGroup {
  id: string;
  name: string;
  access: 'Aberto' | 'Privado';
  focus: string;
  members: number;
  cadence: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Investment Research',
    description:
      'Análise de activos, avaliação de risco e retorno, investigação de mercados e modelos quantitativos.',
    items: ['Asset Analysis', 'Risk & Return', 'Portfolio Analysis'],
    route: '/investment',
    symbol: 'diamond',
  },
  {
    number: '02',
    title: 'Market Intelligence',
    description:
      'Informação económica, estudos sectoriais e análise de tendências para apoiar decisões estratégicas.',
    items: ['Economic Analysis', 'Market Research', 'Industry Studies'],
    route: '/intelligence',
    symbol: 'concentric',
  },
  {
    number: '03',
    title: 'Consulting',
    description:
      'Desenvolvimento de soluções analíticas e estatísticas adaptadas às necessidades de cada cliente.',
    items: ['Data Analysis', 'Financial Analytics', 'Business Analytics'],
    route: '/consulting',
    symbol: 'triangle',
  },
  {
    number: '04',
    title: 'Data Solutions',
    description:
      'Modelação estatística, pipelines de dados e visualizações avançadas para decisões informadas.',
    items: ['Statistical Models', 'Data Pipelines', 'Visualization'],
    route: '/research',
    symbol: 'grid',
  },
];

export const aboutPillars = [
  {
    name: 'Rigor Quantitativo',
    role: 'Métodos estatísticos avançados',
    description: 'Modelos robustos para decisões fundamentadas.',
  },
  {
    name: 'Inteligência de Mercado',
    role: 'Análise sectorial e tendências',
    description: 'Transformamos informação em conhecimento útil.',
  },
  {
    name: 'Soluções à Medida',
    role: 'Consultoria especializada',
    description: 'Abordagens analíticas adaptadas a cada cliente.',
  },
  {
    name: 'Investigação Contínua',
    role: 'Research & Insights',
    description: 'Estudos, publicações e recursos de investigação.',
  },
];

export const communityFeatures: CommunityFeature[] = [
  {
    id: 'discussions',
    title: 'Discussões',
    description:
      'Debates e troca de ideias sobre mercados, economia e análise quantitativa.',
    icon: 'messages-square',
  },
  {
    id: 'groups',
    title: 'Grupos',
    description:
      'Grupos temáticos, colaboração e espaços privados de investigação.',
    icon: 'users-round',
  },
  {
    id: 'knowledge',
    title: 'Conhecimento',
    description: 'Partilha de estudos, publicações, projectos e análises.',
    icon: 'book-open',
  },
  {
    id: 'lab',
    title: 'Prisma Lab',
    description:
      'Um ambiente para desenvolver análises e projectos em R e Python.',
    icon: 'code',
  },
];

export const marketTimeframes: Record<'1M' | '3M' | '6M' | '1Y', TimeframeSeries> = {
  '1M': {
    label: '1 Mês',
    indexValue: '128.45',
    indexDelta: '+1.12%',
    portfolioReturn: '2.14%',
    portfolioDelta: '+0.42%',
    months: ['S1', 'S2', 'S3', 'S4'],
    values: [124.2, 125.8, 126.1, 128.45],
  },
  '3M': {
    label: '3 Meses',
    indexValue: '128.45',
    indexDelta: '+2.45%',
    portfolioReturn: '5.68%',
    portfolioDelta: '+0.94%',
    months: ['ABR', 'MAI', 'JUN'],
    values: [119.8, 123.6, 128.45],
  },
  '6M': {
    label: '6 Meses',
    indexValue: '128.45',
    indexDelta: '+4.82%',
    portfolioReturn: '8.32%',
    portfolioDelta: '+1.18%',
    months: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN'],
    values: [112.4, 115.1, 114.3, 120.5, 123.9, 128.45],
  },
  '1Y': {
    label: '12 Meses',
    indexValue: '128.45',
    indexDelta: '+11.40%',
    portfolioReturn: '14.95%',
    portfolioDelta: '+2.65%',
    months: ['JUL', 'SET', 'NOV', 'JAN', 'MAR', 'JUN'],
    values: [106.2, 109.8, 113.4, 115.9, 121.2, 128.45],
  },
};

export const portfolioProfiles: PortfolioProfile[] = [
  {
    id: 'conservative',
    name: 'Preservação & Renda Fixa',
    subtitle: 'Baixa variância com controlo estrito de drawdown',
    expectedReturn: '7.40%',
    volatility: '4.15%',
    sharpeRatio: '1.18',
    var95: '-2.35%',
    maxDrawdown: '-3.10%',
    allocations: [
      { asset: 'Obrigações Soberanas', weight: 58, riskContribution: 41 },
      { asset: 'Instrumentos Monetários', weight: 24, riskContribution: 9 },
      { asset: 'Acções Defensivas', weight: 12, riskContribution: 34 },
      { asset: 'Activos Reais & Energia', weight: 6, riskContribution: 16 },
    ],
    curveModel: [100, 101.2, 102.1, 103.5, 104.8, 106.1, 107.4],
    curveBenchmark: [100, 100.8, 101.1, 102.0, 102.9, 103.8, 104.9],
  },
  {
    id: 'balanced',
    name: 'Equilíbrio Factorial',
    subtitle: 'Paridade de risco ajustada por regime macroeconómico',
    expectedReturn: '11.25%',
    volatility: '7.80%',
    sharpeRatio: '1.31',
    var95: '-4.60%',
    maxDrawdown: '-6.45%',
    allocations: [
      { asset: 'Obrigações Corporativas & Soberanas', weight: 38, riskContribution: 22 },
      { asset: 'Acções Core & Qualidade', weight: 36, riskContribution: 48 },
      { asset: 'Infraestrutura & Energia', weight: 16, riskContribution: 21 },
      { asset: 'Liquidez Táctica', weight: 10, riskContribution: 9 },
    ],
    curveModel: [100, 102.4, 103.9, 106.8, 108.1, 110.2, 112.6],
    curveBenchmark: [100, 101.4, 102.1, 103.9, 105.0, 106.7, 108.3],
  },
  {
    id: 'dynamic',
    name: 'Quantitativo Dinâmico',
    subtitle: 'Alocação multi-activo com filtragem de momento e volatilidade',
    expectedReturn: '15.80%',
    volatility: '11.40%',
    sharpeRatio: '1.38',
    var95: '-7.15%',
    maxDrawdown: '-9.80%',
    allocations: [
      { asset: 'Acções Globais & Regionais', weight: 52, riskContribution: 56 },
      { asset: 'Matérias-Primas & Energia', weight: 22, riskContribution: 27 },
      { asset: 'Obrigações Indexadas', weight: 18, riskContribution: 12 },
      { asset: 'Reserva Táctica', weight: 8, riskContribution: 5 },
    ],
    curveModel: [100, 103.8, 102.9, 108.5, 111.7, 114.2, 118.4],
    curveBenchmark: [100, 101.9, 101.2, 104.8, 106.4, 108.1, 110.5],
  },
];

export const macroIndicators = [
  { label: 'Crescimento Real PIB (Est.)', value: '4.8%', delta: '+0.6 pp YoY', context: 'Série de referência ilustrativa' },
  { label: 'Inflação Homóloga', value: '5.4%', delta: '-0.8 pp YoY', context: 'Índice de preços agregado' },
  { label: 'Taxa de Referência Monetária', value: '13.50%', delta: '-50 bps', context: 'Política monetária trimestral' },
  { label: 'Índice Sectorial Composto', value: '128.45', delta: '+4.82% 6M', context: 'Base 100 = Jan 2025' },
];

export const sectorBriefs: SectorBrief[] = [
  {
    id: 'eco-01',
    sector: 'Economia',
    title: 'Dinâmica da Política Monetária e Transmissão de Crédito',
    period: 'Q4 2026',
    horizon: '12 meses',
    summary:
      'Avaliação quantitativa do desfasamento temporal entre ajustamentos da taxa directora e o custo efectivo do crédito corporativo.',
    keyMetricLabel: 'Elasticidade Crédito/Taxa',
    keyMetricValue: '-0.42',
    drivers: [
      'Desaceleração gradual da inflação subjacente em bens transaccionáveis.',
      'Estabilização das reservas líquidas externas ao longo de três trimestres.',
      'Rebalanceamento da dívida pública de curto para médio prazo.',
    ],
    risks: [
      'Choques climáticos sobre cadeias alimentares regionais.',
      'Volatilidade nos custos logísticos e fretes marítimos.',
    ],
    outlook:
      'Cenário base aponta para normalização progressiva das taxas reais com melhoria gradual da liquidez interbancária.',
  },
  {
    id: 'fin-01',
    sector: 'Finanças',
    title: 'Liquidez Bancária, Margem Financeira e Risco de Carteira',
    period: 'Q4 2026',
    horizon: '6–12 meses',
    summary:
      'Estudo comparativo da eficiência operacional, cobertura de imparidades e concentração sectorial no sistema financeiro.',
    keyMetricLabel: 'Rácio Solvabilidade Médio',
    keyMetricValue: '19.4%',
    drivers: [
      'Digitalização dos canais de captação de depósitos de retalho.',
      'Crescimento consistente das receitas de comissões e pagamentos electrónicos.',
    ],
    risks: [
      'Concentração de crédito em grandes projectos extractivos e estatais.',
      'Sensibilidade da carteira de títulos a variações da curva de rendimentos.',
    ],
    outlook:
      'Rentabilidade resiliente sustentada por disciplina de custos e transição para modelos analíticos de scoring de crédito.',
  },
  {
    id: 'agr-01',
    sector: 'Agricultura',
    title: 'Cadeias de Valor Agro-Industriais e Produtividade Regional',
    period: 'Q4 2026',
    horizon: '18 meses',
    summary:
      'Mapeamento estatístico de rendimentos por hectare, acesso a insumos e integração logística em corredores agrícolas.',
    keyMetricLabel: 'Variação Produtividade',
    keyMetricValue: '+6.2%',
    drivers: [
      'Expansão de contratos de fornecimento estruturado com processamento local.',
      'Melhoria na armazenagem refrigerada e redução de perdas pós-colheita.',
    ],
    risks: [
      'Irregularidade pluviométrica na campanha agrícola principal.',
      'Dependência de fertilizantes importados sujeitos a variação cambial.',
    ],
    outlook:
      'Potencial elevado em culturas de alto valor acrescentado quando apoiadas por financiamento baseado em dados históricos.',
  },
  {
    id: 'ene-01',
    sector: 'Energia',
    title: 'Transição Energética, Capacidade Instalada e Projectos de Gás',
    period: 'Q4 2026',
    horizon: '24 meses',
    summary:
      'Análise técnico-económica da matriz energética, investimentos em rede de transmissão e projectos de energia renovável.',
    keyMetricLabel: 'Capacidade em Expansão',
    keyMetricValue: '+420 MW',
    drivers: [
      'Entrada de novas centrais híbridas solares e reforço da rede regional.',
      'Contratos de exportação energética de longo prazo para mercados vizinhos.',
    ],
    risks: [
      'Atrasos em licenciamento e financiamento de linhas de alta tensão.',
      'Risco de execução em infraestruturas de grande escala.',
    ],
    outlook:
      'Sector mantém papel estruturante na balança de pagamentos e na atracção de investimento directo estrangeiro.',
  },
  {
    id: 'tel-01',
    sector: 'Telecomunicações',
    title: 'Penetração de Dados Móveis e Serviços Financeiros Digitais',
    period: 'Q4 2026',
    horizon: '12 meses',
    summary:
      'Modelação da receita média por utilizador (ARPU), expansão de cobertura 4G/fibra e adopção de carteiras móveis.',
    keyMetricLabel: 'Crescimento Tráfego Dados',
    keyMetricValue: '+28.5%',
    drivers: [
      'Substituição contínua de tráfego de voz por serviços de dados e pagamentos.',
      'Partilha de infraestrutura passiva entre operadores reduzindo CAPEX unitário.',
    ],
    risks: [
      'Pressão competitiva sobre tarifas de dados em zonas urbanas.',
      'Custos energéticos elevados para alimentação de estações remotas.',
    ],
    outlook:
      'Crescimento sustentado por serviços financeiros digitais e conectividade empresarial em centros secundários.',
  },
];

export const researchCatalog: ResearchItem[] = [
  {
    id: 'wp-2026-01',
    category: 'Research Papers',
    code: 'PRISMA-WP-014',
    title: 'Modelos GARCH e Estimação de Volatilidade em Mercados de Baixa Liquidez',
    authors: 'Equipa de Investigação Quantitativa Prisma',
    date: 'Outubro 2026',
    sector: 'Econometria Financeira',
    abstract:
      'Este estudo investiga o desempenho preditivo de especificações GARCH assimétricas e modelos de volatilidade estocástica aplicados a séries de retornos caracterizadas por negociação intermitente e elevada curtose.',
    methodology:
      'Estimação por máxima verosimilhança com distribuições t-Student assimétricas sobre séries diárias ajustadas por liquidez, comparando erro quadrático médio fora da amostra (out-of-sample).',
    findings: [
      'Modelos EGARCH com correcção de liquidez reduzem o erro de previsão de VaR a 95% em 18.4% face a janelas móveis simples.',
      'A persistência de choques de volatilidade é significativamente maior após episódios de iliquidez prolongada.',
      'A calibração dinâmica de intervalos melhora a eficiência de alocação de capital em carteiras institucionais.',
    ],
  },
  {
    id: 'mr-2026-02',
    category: 'Market Reports',
    code: 'PRISMA-MR-029',
    title: 'Relatório Sectorial: Estrutura de Capital e Rentabilidade no Sector Energético',
    authors: 'Divisão de Market Intelligence',
    date: 'Novembro 2026',
    sector: 'Energia & Infraestrutura',
    abstract:
      'Análise abrangente dos múltiplos operacionais, alavancagem financeira e sensibilidade cambial de operadores energéticos e projectos de geração eléctrica na região austral.',
    methodology:
      'Análise de painel sobre demonstrações financeiras auditadas de 2019 a 2025, combinada com testes de stress sobre curvas de juros e preços de combustíveis.',
    findings: [
      'Projectos com receitas indexadas a contratos de longo prazo apresentam desvio-padrão de EBITDA 41% inferior à média do sector.',
      'A cobertura de serviço da dívida mantém-se robusta acima de 1.65x mesmo em cenários de depreciação moderada.',
    ],
  },
  {
    id: 'dl-2026-03',
    category: 'Data Library',
    code: 'PRISMA-DL-008',
    title: 'Série Histórica Harmonizada: Indicadores Macroeconómicos e Monetários (2015–2026)',
    authors: 'Data Solutions & Engenharia Estatística',
    date: 'Actualizado Novembro 2026',
    sector: 'Macroeconomia',
    variablesCount: '24 variáveis · Periodicidade mensal e trimestral',
    abstract:
      'Conjunto de dados estruturado e documentado reunindo séries de inflação, agregados monetários, taxas de juro de referência, balança comercial e índices sectoriais prontos para análise em R e Python.',
    methodology:
      'Normalização de fontes oficiais, tratamento documentado de quebras estruturais, dessazonalização X-13ARIMA-SEATS e validação cruzada automatizada.',
    findings: [
      'Formato compatível com pipelines reproduzíveis em pandas e tidyverse.',
      'Inclui dicionário de metadados completo e notas metodológicas por variável.',
    ],
  },
  {
    id: 'wp-2026-04',
    category: 'Research Papers',
    code: 'PRISMA-WP-011',
    title: 'Optimização de Carteiras sob Restrições de Liquidez e Concentração Sectorial',
    authors: 'Equipa de Investment Research',
    date: 'Setembro 2026',
    sector: 'Gestão de Carteiras',
    abstract:
      'Formulação de um modelo de optimização robusta (Black-Litterman estendido) com penalização explícita por concentração e limites de rotação de carteira.',
    methodology:
      'Programação quadrática convexa com estimação shrinkage da matriz de covariâncias (Ledoit-Wolf) para mitigar erro de amostragem.',
    findings: [
      'A aplicação de estimadores shrinkage reduz a variância realizada fora da amostra em 14.2%.',
      'Restrições de concentração melhoram a estabilidade dos pesos óptimos em janelas de rebalanceamento trimestral.',
    ],
  },
];

export const initialDiscussions: DiscussionThread[] = [
  {
    id: 'disc-1',
    topic: 'Métodos Quantitativos',
    title: 'Estimação de matrizes de covariância em séries curtas: Ledoit-Wolf vs. Modelos Factoriais',
    author: 'Helena Mucavel',
    role: 'Investigadora Quantitativa',
    timestamp: 'Há 2 horas',
    excerpt:
      'Quando o número de activos se aproxima do número de observações mensais, a matriz amostral torna-se mal condicionada. Que abordagens de regularização têm apresentado melhor estabilidade fora da amostra?',
    replies: [
      {
        id: 'rep-1',
        author: 'Tiago Nhantumbo',
        role: 'Analista de Risco',
        text: 'Em carteiras com 15 a 30 activos regionais, o shrinkage não-linear combinado com um modelo de 2 factores macro reduz drasticamente a rotação no rebalanceamento.',
        time: 'Há 1 hora',
      },
    ],
  },
  {
    id: 'disc-2',
    topic: 'Economia',
    title: 'Impacto do desfasamento da taxa directora na inflação de serviços vs. bens alimentares',
    author: 'André Sitoe',
    role: 'Economista Sectorial',
    timestamp: 'Ontem',
    excerpt:
      'Os testes VAR estruturais sugerem que o canal cambial responde mais rápido do que o canal de crédito. Partilho notas preliminares sobre a decomposição da variância.',
    replies: [
      {
        id: 'rep-2',
        author: 'Sofia Cossa',
        role: 'Consultora Analítica',
        text: 'Faz sentido separar bens importados da componente agrícola sazonal antes de estimar as funções de resposta ao impulso.',
        time: 'Há 14 horas',
      },
    ],
  },
  {
    id: 'disc-3',
    topic: 'R & Python',
    title: 'Fluxo de trabalho reproduzível para séries temporais macroeconómicas em R (fable + targets)',
    author: 'Marcos Tembe',
    role: 'Engenheiro de Dados',
    timestamp: 'Há 3 dias',
    excerpt:
      'Estruturámos um pipeline declarativo para actualização automática de relatórios trimestrais com validação de esquema antes da estimação ARIMA.',
    replies: [],
  },
];

export const communityGroups: ResearchGroup[] = [
  {
    id: 'grp-1',
    name: 'Econometria & Séries Temporais',
    access: 'Aberto',
    focus: 'Previsão macroeconómica, VAR, GARCH e validação fora da amostra',
    members: 48,
    cadence: 'Sessões quinzenais',
    description: 'Grupo técnico dedicado à partilha de cadernos analíticos, código e revisão metodológica.',
  },
  {
    id: 'grp-2',
    name: 'Análise de Risco & Carteiras',
    access: 'Aberto',
    focus: 'Modelos factoriais, VaR, testes de stress e optimização de carteiras',
    members: 36,
    cadence: 'Debates semanais',
    description: 'Discussão aplicada sobre construção de portfólios e medição quantitativa de risco.',
  },
  {
    id: 'grp-3',
    name: 'Investigação Sectorial: Energia & Agricultura',
    access: 'Privado',
    focus: 'Projectos de consultoria e estudos conjuntos sobre cadeias produtivas',
    members: 14,
    cadence: 'Acesso sob convite',
    description: 'Espaço reservado para equipas de investigação multidisciplinar e troca de bases de dados.',
  },
  {
    id: 'grp-4',
    name: 'Prisma Lab — Python & R',
    access: 'Aberto',
    focus: 'Desenvolvimento colaborativo de scripts estatísticos e visualizações',
    members: 62,
    cadence: 'Contínuo',
    description: 'Repositório vivo de boas práticas para ciência de dados aplicada a finanças e economia.',
  },
];

export const labSnippets = {
  python: {
    filename: 'portfolio_risk_metrics.py',
    language: 'Python 3.12 · numpy / pandas / scipy',
    description: 'Cálculo de retorno anualizado, volatilidade, rácio de Sharpe e Value-at-Risk paramétrico.',
    code: `import numpy as np
import pandas as pd

def evaluate_portfolio(returns: pd.Series, rf_annual: float = 0.045) -> dict:
    ann_return = (1 + returns.mean()) ** 252 - 1
    ann_vol = returns.std(ddof=1) * np.sqrt(252)
    sharpe = (ann_return - rf_annual) / ann_vol
    var_95 = np.percentile(returns, 5)
    return {
        "retorno_anual": round(ann_return * 100, 2),
        "volatilidade": round(ann_vol * 100, 2),
        "sharpe": round(sharpe, 2),
        "var_diario_95": round(var_95 * 100, 2),
    }`,
    outputs: [
      { metric: 'Retorno Anualizado', value: '11.25%' },
      { metric: 'Volatilidade Anualizada', value: '7.80%' },
      { metric: 'Rácio de Sharpe', value: '1.31' },
      { metric: 'VaR Diário (95%)', value: '-1.14%' },
    ],
    series: [0.4, 1.1, 0.8, 1.9, 2.3, 1.7, 2.8, 3.4, 3.1, 4.2],
  },
  r: {
    filename: 'macro_arima_forecast.R',
    language: 'R 4.4 · forecast / tsibble',
    description: 'Ajustamento automático de modelo ARIMA sazonal para projecção de índice macroeconómico.',
    code: `library(forecast)

fit_macro_series <- function(series_ts, horizon = 6) {
  fit <- auto.arima(series_ts, seasonal = TRUE, stepwise = FALSE)
  fc  <- forecast(fit, h = horizon, level = c(80, 95))
  list(
    model = as.character(fit),
    aic   = round(AIC(fit), 2),
    mean  = round(as.numeric(fc$mean), 2)
  )
}`,
    outputs: [
      { metric: 'Especificação', value: 'ARIMA(1,1,1)(0,1,1)[12]' },
      { metric: 'Critério AIC', value: '214.68' },
      { metric: 'RMSE Out-of-Sample', value: '0.74' },
      { metric: 'Horizonte Projectado', value: '6 meses' },
    ],
    series: [118.4, 119.2, 120.8, 121.5, 122.9, 124.1, 125.0, 126.4, 127.6, 128.9],
  },
};

export const roadmapPhases = [
  { phase: '01', title: 'Estrutura técnica e navegação', status: 'Em curso' },
  { phase: '02', title: 'Desenvolvimento das páginas institucionais', status: 'Em curso' },
  { phase: '03', title: 'Arquitectura e backend da Comunidade', status: 'Planeado' },
  { phase: '04', title: 'Autenticação, perfis e área de clientes', status: 'Planeado' },
  { phase: '05', title: 'Publicações, comentários e grupos', status: 'Planeado' },
  { phase: '06', title: 'Gestão de serviços e pedidos de clientes', status: 'Planeado' },
  { phase: '07', title: 'Prisma Lab — Python e R', status: 'Planeado' },
  { phase: '08', title: 'Testes, segurança e publicação', status: 'Planeado' },
];