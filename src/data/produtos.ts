export type Produto = {
    id: number;
    nome: string;
    categoria: string;
    preco: number;
    estoque: number;
};
 
export const produtos: Produto[] = [
    {
        id: 1,
        nome: "Notebook Positivo Motion Q232A",
        categoria: "Computadores",
        preco: 1299,
        estoque: 1,
    },
    {
        id: 2,
        nome: "Mouse Multilaser Básico USB",
        categoria: "Acessórios",
        preco: 19.9,
        estoque: 0,
    },
    {
        id: 3,
        nome: "Teclado Multilaser Slim USB",
        categoria: "Acessórios",
        preco: 39.9,
        estoque: 0,
    },

    {
        id: 4,
        nome: 'Monitor AOC LED 18,5"',
        categoria: "Monitores",
        preco: 399,
        estoque: 1,
    },
    {
        id: 5,
        nome: "Impressora HP DeskJet 2774",
        categoria: "Impressoras",
        preco: 349,
        estoque: 2,
    },
    {
        id: 6,
        nome: "Webcam Multilaser WC045",
        categoria: "Acessórios",
        preco: 59.9,
        estoque: 0,
    },
    {
        id: 7,
        nome: "Óculos de Visão Noturna Digital",
        categoria: "Tecnologia",
        preco: 899.90,
        estoque: 5,
    },
    {
        id: 8,nome: "Rastreador GPS Portátil",
        categoria: "Eletrônicos",
        preco: 249.90,
        estoque: 12,
    },
    {
        id: 9,nome: "Lançador de Gancho Retrátil",
        categoria: "Equipamentos Táticos",
        preco: 1299.90,
        estoque: 2,
    },
    {
        id: 10,nome: "Mini Câmera de Monitoramento Wi-Fi",
        categoria: "Segurança Eletrônica",
        preco: 329.90,
        estoque: 6,
    },
];
 