export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: "colares" | "brincos" | "pulseiras" | "aneis" | "conjuntos";
    images: string[];
    stockQuantity: number;
    isVisible: boolean;
}

export const products: Product[] = [
    {
        id: "1",
        name: "Colar Elo Português",
        description: "Um clássico atemporal. Este colar em elo português é banhado a ouro 18k, oferecendo um brilho sofisticado e duradouro. Perfeito para usar sozinho ou em composições.",
        price: 299.00,
        category: "colares",
        images: ["/placeholder-product.jpg"],
        stockQuantity: 10,
        isVisible: true
    },
    {
        id: "2",
        name: "Brinco Gota Dourada",
        description: "Elegância minimalista. Brinco em formato de gota, leve e confortável para o dia a dia. Acabamento polido de alta qualidade.",
        price: 149.00,
        category: "brincos",
        images: ["/placeholder-product.jpg"],
        stockQuantity: 15,
        isVisible: true
    },
    {
        id: "3",
        name: "Pulseira Malha Fita",
        description: "Sofisticação moderna. A malha fita reflete a luz de forma única, criando um efeito visual deslumbrante no pulso.",
        price: 189.00,
        category: "pulseiras",
        images: ["/placeholder-product.jpg"],
        stockQuantity: 8,
        isVisible: true
    },
    {
        id: "4",
        name: "Anel Solitário Clássico",
        description: "O símbolo da delicadeza. Anel solitário com zircônia de alto brilho, ideal para presentear ou celebrar momentos especiais.",
        price: 129.00,
        category: "aneis",
        images: ["/placeholder-product.jpg"],
        stockQuantity: 12,
        isVisible: true
    },
    {
        id: "5",
        name: "Conjunto Pérolas",
        description: "Tradicional e chique. Conjunto de colar e brincos de pérolas shell, garantindo uniformidade e beleza incomparável.",
        price: 350.00,
        category: "conjuntos",
        images: ["/placeholder-product.jpg"],
        stockQuantity: 5,
        isVisible: true
    }
];
