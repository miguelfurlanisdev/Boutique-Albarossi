/* ==========================================================
   CONFIG.JS — tudo que muda no dia a dia fica AQUI.
   Não precisa mexer em index.html, style.css ou script.js.
   ========================================================== */

const LOJA = {
  nome: "Boutique Albarossi",

  // WhatsApp: só números, com 55 + DDD. Ex.: "5515999999999"
  // PENDENTE: enquanto estiver vazio, o link abre o WhatsApp sem destinatário.
  whatsapp: "",

  instagram: "https://www.instagram.com/boutique.albarossi/",

  // A CONFIRMAR com a proprietária antes de publicar.
  endereco: "Rua Araquara, 410, Jardim Leocádia, Sorocaba – SP",

  // Preencha só depois de confirmar. Ex.: "Seg a Sex, 9h às 18h"
  horario: "",

  // true = mostra o selo "Peça de referência" nos cards (fotos provisórias).
  // Mude para false quando usar fotos autorizadas e peças reais.
  modoPrototipo: true,

  // Mensagens do WhatsApp. {peca} é trocado pelo nome da peça.
  msgGeral: "Olá! Vim pelo site da Boutique Albarossi e gostaria de mais informações.",
  msgPeca:  "Olá! Vi a peça {peca} no site da Boutique Albarossi e gostaria de saber mais informações sobre disponibilidade, tamanhos e preço."
};

// Categorias. Sem "imagem" = card com placeholder; sem peças = aparece "Em breve".
const CATEGORIAS = [
  { id: "conjuntos", nome: "Conjuntos",              desc: "Peças que já nascem combinadas.", imagem: "assets/img/conjunto-rosa.jpg" },
  { id: "calcas",    nome: "Calças",                 desc: "Caimento e conforto no dia a dia.", imagem: "assets/img/calca-rosa.jpg" },
  { id: "saias",     nome: "Saias",                  desc: "", imagem: "" },
  { id: "shorts",    nome: "Shorts",                 desc: "", imagem: "" },
  { id: "terceiras", nome: "Blusas e terceiras peças", desc: "O toque final do look.", imagem: "assets/img/casaco-rosa.jpg" },
  { id: "acessorios",nome: "Acessórios",             desc: "Detalhes que transformam.", imagem: "assets/img/chapeu-pelo.jpg" }
];

/* Vitrine. Para ADICIONAR uma peça: copie um bloco e mude os campos.
   Para REMOVER: apague o bloco.
   - imagem: coloque o arquivo em assets/img/ e escreva o caminho
   - preco: só preencha se confirmado. Ex.: "R$ 189,90" (null = não mostra)
   - disponibilidade: só se atualizada. Ex.: "Disponível" (null = "Consulte a disponibilidade")
   - pos: enquadramento da foto no card ("50% 30%" = centro, um pouco acima)
   Nomes abaixo são PROVISÓRIOS (descrevem a foto) — confirmar com a proprietária. */
const PRODUTOS = [
  { nome: "Conjunto rosa de calça e casaco",  categoria: "conjuntos",  imagem: "assets/img/conjunto-rosa.jpg",     pos: "50% 30%", preco: null, disponibilidade: null },
  { nome: "Conjunto turquesa e pink",         categoria: "conjuntos",  imagem: "assets/img/conjunto-turquesa.jpg", pos: "50% 40%", preco: null, disponibilidade: null },
  { nome: "Calça pink de alfaiataria",        categoria: "calcas",     imagem: "assets/img/calca-rosa.jpg",        pos: "50% 50%", preco: null, disponibilidade: null },
  { nome: "Casaco longo rosa",                categoria: "terceiras",  imagem: "assets/img/casaco-rosa.jpg",       pos: "50% 25%", preco: null, disponibilidade: null },
  { nome: "Blazer rosa",                      categoria: "terceiras",  imagem: "assets/img/blazer-rosa.jpg",       pos: "62% 40%", preco: null, disponibilidade: null },
  { nome: "Chapéu de pelo marrom",            categoria: "acessorios", imagem: "assets/img/chapeu-pelo.jpg",       pos: "50% 30%", preco: null, disponibilidade: null }
];
