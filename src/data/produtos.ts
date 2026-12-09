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
        estoque: 8,
    },
    {
        id: 2,
        nome: "Mouse Multilaser Básico USB",
        categoria: "Acessórios",
        preco: 19.9,
        estoque: 15,
    },
    {
        id: 3,
        nome: "Teclado Multilaser Slim USB",
        categoria: "Acessórios",
        preco: 39.9,
        estoque: 6,
    },

    {
        id: 4,
        nome: 'Monitor AOC LED 18,5"',
        categoria: "Monitores",
        preco: 399,
        estoque: 0,
    },
    {
        id: 5,
        nome: "Impressora HP DeskJet 2774",
        categoria: "Impressoras",
        preco: 349,
        estoque: 4,
    },
    {
        id: 6,
        nome: "Webcam Multilaser WC045",
        categoria: "Acessórios",
        preco: 59.9,
        estoque: 12,
    },
];
 