import ProductForm from "@/components/ProductForm";
import { products } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '2rem' }}>Editar Produto</h1>
            <ProductForm product={product} isEdit={true} />
        </div>
    );
}
