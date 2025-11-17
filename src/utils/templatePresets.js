// Template presets for quick start

export const templatePresets = [
  {
    id: 'business-proposal',
    name: 'Business Proposal',
    description: 'Professional corporate template for business proposals',
    icon: '💼',
    category: 'Business',
    options: {
      style: 'corporate',
      baseHue: 210,
      colorScheme: 'monochromatic',
      typography: 'Corporate Professional',
      layout: 'classic-document',
    },
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description: 'Eye-catching design for creative portfolios',
    icon: '🎨',
    category: 'Creative',
    options: {
      style: 'creative',
      baseHue: 280,
      colorScheme: 'triadic',
      typography: 'Creative Modern',
      layout: 'portfolio',
    },
  },
  {
    id: 'minimal-resume',
    name: 'Minimal Resume',
    description: 'Clean and modern resume template',
    icon: '📄',
    category: 'Professional',
    options: {
      style: 'minimal',
      baseHue: 0,
      colorScheme: 'monochromatic',
      typography: 'Modern Sans',
      layout: 'modern-split',
    },
  },
  {
    id: 'abstract-flyer',
    name: 'Abstract Flyer',
    description: 'Bold and dynamic flyer design',
    icon: '✨',
    category: 'Marketing',
    options: {
      style: 'abstract',
      baseHue: 15,
      colorScheme: 'split-complementary',
      typography: 'Elegant Contrast',
      layout: 'presentation',
    },
  },
  {
    id: 'executive-summary',
    name: 'Executive Summary',
    description: 'Professional executive summary layout',
    icon: '📊',
    category: 'Business',
    options: {
      style: 'corporate',
      baseHue: 200,
      colorScheme: 'complementary',
      typography: 'Corporate Professional',
      layout: 'executive-brief',
    },
  },
  {
    id: 'magazine-layout',
    name: 'Magazine Layout',
    description: 'Editorial-style magazine template',
    icon: '📰',
    category: 'Editorial',
    options: {
      style: 'creative',
      baseHue: 340,
      colorScheme: 'analogous',
      typography: 'Elegant Contrast',
      layout: 'magazine',
    },
  },
  {
    id: 'infographic',
    name: 'Infographic',
    description: 'Data visualization and infographic layout',
    icon: '📈',
    category: 'Data',
    options: {
      style: 'minimal',
      baseHue: 170,
      colorScheme: 'complementary',
      typography: 'Technical Clarity',
      layout: 'infographic',
    },
  },
  {
    id: 'friendly-report',
    name: 'Friendly Report',
    description: 'Approachable and warm report design',
    icon: '📝',
    category: 'Business',
    options: {
      style: 'minimal',
      baseHue: 30,
      colorScheme: 'analogous',
      typography: 'Friendly Professional',
      layout: 'classic-document',
    },
  },
];

export const categories = [
  'All',
  'Business',
  'Creative',
  'Professional',
  'Marketing',
  'Editorial',
  'Data',
];

export const getPresetsByCategory = (category) => {
  if (category === 'All') return templatePresets;
  return templatePresets.filter((preset) => preset.category === category);
};
