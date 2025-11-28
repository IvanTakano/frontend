import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
    return (
        <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '2rem' }}>Novo Produto</h1>
            <ProductForm />
        </div>
    );
}
