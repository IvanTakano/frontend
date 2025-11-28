import { z } from "zod";

export const ProductSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres").max(120, "Nome deve ter no máximo 120 caracteres"),
    description: z.string().max(2000, "Descrição deve ter no máximo 2000 caracteres").optional(),
    price: z.number().min(0.01, "Preço deve ser maior que zero").multipleOf(0.01),
    category: z.enum(["colares", "brincos", "pulseiras", "aneis", "conjuntos"]),
    images: z.array(z.string().url()).min(1, "Pelo menos uma imagem é necessária").max(5, "Máximo de 5 imagens"),
    stockQuantity: z.number().int().min(0, "Estoque não pode ser negativo"),
    isVisible: z.boolean(),
});

export type Product = z.infer<typeof ProductSchema>;
