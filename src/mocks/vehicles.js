export const vehicles = [
  { id: '1', brand: 'FIAT', model: 'FIAT DOBLO ADV 1.8 FLEX', plate: 'KMN6I18' },
  { id: '2', brand: 'FIAT', model: 'FIAT ARGO DRIVE 1.0', plate: 'QPF2D66' },
  { id: '3', brand: 'FIAT', model: 'FIAT ARGO DRIVE 1.0', plate: 'QPF2D66' },
];

// Tributos fictícios por placa (status: 'paid' | 'pending').
export const vehicleTaxes = {
  KMN6I18: [
    { id: 'kmn-ipva-2026', type: 'IPVA', description: 'IPVA 2026', amount: 1843.27, dueDate: '2026-03-20', status: 'paid' },
    { id: 'kmn-lic-2026', type: 'LICENCIAMENTO', description: 'Licenciamento 2026', amount: 160.22, dueDate: '2026-07-31', status: 'pending' },
    { id: 'kmn-mul-1', type: 'MULTA', description: 'Multa — excesso de velocidade', amount: 130.16, dueDate: '2026-12-30', status: 'pending' },
  ],
  QPF2D66: [
    { id: 'qpf-ipva-2026', type: 'IPVA', description: 'IPVA 2026', amount: 2210.5, dueDate: '2026-03-20', status: 'pending' },
    { id: 'qpf-lic-2026', type: 'LICENCIAMENTO', description: 'Licenciamento 2026', amount: 160.22, dueDate: '2026-07-31', status: 'paid' },
  ],
};
