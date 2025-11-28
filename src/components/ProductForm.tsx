"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/schemas";
import ImageUpload from "@/components/ImageUpload";

interface ProductFormProps {
    product?: Product;
    isEdit?: boolean;
}

export default function ProductForm({ product, isEdit = false }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: product?.name || "",
        description: product?.description || "",
        price: product?.price || 0,
        category: product?.category || "colares",
        images: product?.images || [""],
        stockQuantity: product?.stockQuantity || 0,
        isVisible: product?.isVisible ?? true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const url = isEdit ? `/api/products/${product?.id}` : '/api/products';
            const method = isEdit ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Erro ao salvar produto');
            }

            alert(isEdit ? "Produto atualizado com sucesso!" : "Produto criado com sucesso!");
            router.push("/backoffice/products");
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro desconhecido');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {/* Nome */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                        Nome do Produto *
                    </label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                        minLength={3}
                        maxLength={120}
                    />
                </div>

                {/* Descrição */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                        Descrição
                    </label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '100px' }}
                        maxLength={2000}
                    />
                </div>

                {/* Preço e Categoria */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            Preço (R$) *
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            required
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            Categoria *
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            required
                        >
                            <option value="colares">Colares</option>
                            <option value="brincos">Brincos</option>
                            <option value="pulseiras">Pulseiras</option>
                            <option value="aneis">Anéis</option>
                            <option value="conjuntos">Conjuntos</option>
                        </select>
                    </div>
                </div>

                {/* Imagens */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                        Imagem do Produto *
                    </label>
                    <ImageUpload
                        currentImage={formData.images[0]}
                        onImageUploaded={(url) => setFormData({ ...formData, images: [url] })}
                    />
                    <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem' }}>
                        Formatos aceitos: PNG, JPG, WebP (máx. 5MB)
                    </p>
                </div>

                {/* Estoque e Visibilidade */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            Estoque *
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={formData.stockQuantity}
                            onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) })}
                            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            required
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            Visibilidade
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem' }}>
                            <input
                                type="checkbox"
                                checked={formData.isVisible}
                                onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                                style={{ width: '18px', height: '18px' }}
                            />
                            <span style={{ fontSize: '0.9rem' }}>Produto visível na loja</span>
                        </label>
                    </div>
                </div>


                {/* Error Message */}
                {error && (
                    <div style={{ padding: '1rem', backgroundColor: '#ffebee', color: '#c62828', borderRadius: '4px' }}>
                        {error}
                    </div>
                )}

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: '0.8rem',
                            backgroundColor: loading ? '#ccc' : 'var(--foreground)',
                            color: 'var(--background)',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            fontWeight: 500,
                        }}
                    >
                        {loading ? 'Salvando...' : (isEdit ? "Atualizar Produto" : "Criar Produto")}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        disabled={loading}
                        style={{
                            padding: '0.8rem 2rem',
                            backgroundColor: '#f0f0f0',
                            color: '#333',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                        }}
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </form>
    );
}
