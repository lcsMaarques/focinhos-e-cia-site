// Fonte de todos os dados: anúncio no TeleListas (consultado em 12/12/2026).
// Itens marcados CONFIRMAR precisam de validação com o cliente antes de publicar.

export const empresa = {
  nome: "Focinhos & Cia",
  descricao:
    "Pet shop em São Mateus, Juiz de Fora, especializado em dar carinho e deixar cães e gatos cheirosos e limpinhos.",
  url: "https://focinhosecia.com.br", // CONFIRMAR: domínio ainda não existe
  telefone: { exibir: "(32) 3213-5758", tel: "+553232135758" },
  // WhatsApp confirmado no Instagram da própria loja (12/12/2026).
  whatsapp: {
    exibir: "(32) 99110-4448",
    link: "https://wa.me/5532991104448?text=" + encodeURIComponent("Olá! Vim pelo site da Focinhos & Cia."),
  },
  facebook: "https://www.facebook.com/focinhoseciajf",
  instagram: { usuario: "@focinhosecia", url: "https://www.instagram.com/focinhosecia/" },
  endereco: {
    rua: "Rua Chanceler Oswaldo Aranha, 158",
    bairro: "São Mateus",
    cidade: "Juiz de Fora",
    uf: "MG",
    cep: "36025-007",
  },
  mapa: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Chanceler Oswaldo Aranha, 158, São Mateus, Juiz de Fora - MG, 36025-007"),
  pagamento: "Cartão de crédito Visa e Mastercard", // CONFIRMAR: Pix, débito, dinheiro?
};

// CONFIRMAR: horários do anúncio de terceiros. dia: 0 = domingo (Date#getDay).
export const horarios = [
  { dia: 1, nome: "Segunda", abre: "09:00", fecha: "19:30" },
  { dia: 2, nome: "Terça", abre: "09:00", fecha: "19:30" },
  { dia: 3, nome: "Quarta", abre: "09:00", fecha: "19:30" },
  { dia: 4, nome: "Quinta", abre: "09:00", fecha: "19:30" },
  { dia: 5, nome: "Sexta", abre: "09:00", fecha: "19:30" },
  { dia: 6, nome: "Sábado", abre: "09:00", fecha: "13:30" },
  { dia: 0, nome: "Domingo", abre: "09:00", fecha: "13:30" },
] as const;

// O anúncio cita banho (cheiroso e limpinho), cães e gatos e as marcas vendidas.
// CONFIRMAR: tosa, hidratação, busca e entrega e preços não aparecem em nenhuma fonte.
export const servicos = [
  {
    titulo: "Banho com carinho",
    texto: "O pet volta para casa cheiroso, limpinho e tranquilo. Cães e gatos, com o tempo de cada um.",
  },
  {
    titulo: "Ração e petiscos",
    texto: "Marcas que os tutores do bairro já conhecem, para a rotina de cães e gatos.",
  },
  {
    titulo: "Acessórios",
    texto: "Coleiras, guias e brinquedos para os passeios e as horas em casa.",
  },
];

export const marcas = [
  "Royal Canin", "Pedigree", "Whiskas", "Proline", "Natureline", "Tutano", "Docat", "Zeedog", "Ecovet",
];
