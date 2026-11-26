/* ==========================================================
   CONFIG.JS — tudo que muda no dia a dia fica AQUI.
   ========================================================== */

const LOJA = {
  nome: "Boutique Albarossi",

  // WhatsApp: só números, com 55 + DDD. Ex.: "5515999999999"
  // PENDENTE: enquanto vazio, o link abre o WhatsApp sem destinatário.
  whatsapp: "",

  instagram: "https://www.instagram.com/boutique.albarossi/",
  instagramUsuario: "@boutique.albarossi",

  // A CONFIRMAR com a proprietária antes de publicar.
  endereco: "Rua Araquara, 410, Jardim Leocádia, Sorocaba – SP",

  // Preencha só depois de confirmar. Ex.: "Seg a Sex, 9h às 18h"
  horario: "",

  // true = mostra o selo "Foto de referência" (fotos provisórias).
  // Mude para false quando usar as fotos escolhidas pela Fátima.
  modoPrototipo: true,

  msgGeral: "Olá! Vim pelo site da Boutique Albarossi e gostaria de mais informações.",
  msgPeca:  "Olá! Vi a peça {peca} no site da Boutique Albarossi e gostaria de saber mais informações sobre disponibilidade, tamanhos e preço."
};

/* Seleção da Fátima: SÓ 3 OU 4 peças, escolhidas por ela, só para dar noção
   da qualidade. Não é catálogo. Para trocar: mude nome e imagem (arquivo em
   assets/img/). pos = enquadramento da foto. Nomes abaixo são PROVISÓRIOS. */
const SELECAO = [
  { nome: "Conjunto turquesa e pink", imagem: "assets/img/conjunto-turquesa.jpg", pos: "55% 40%" },
  { nome: "Blazer rosa",              imagem: "assets/img/blazer-rosa.jpg",       pos: "62% 35%" },
  { nome: "Casaco longo rosa",        imagem: "assets/img/casaco-rosa.jpg",       pos: "50% 25%" }
];
