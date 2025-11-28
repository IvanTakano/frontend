"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";

export default function Home() {
  const { products, loading } = useProducts({ limit: 4, visible: true });

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        height: '80vh',
        backgroundColor: '#f5f5f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Placeholder for Hero Image - Replace with actual image later */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#e0e0d1', // Fallback color
          opacity: 0.5,
          zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', padding: '0 2rem' }}>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '3.5rem',
            marginBottom: '1.5rem',
            color: '#333'
          }}>
            Elegância em cada detalhe.
          </h1>
          <p style={{
            fontSize: '1.1rem',
            marginBottom: '2.5rem',
            color: '#555',
            lineHeight: '1.6'
          }}>
            Descubra a coleção exclusiva de semijoias que realçam sua beleza natural.
            Design atemporal para mulheres autênticas.
          </p>
          <Link href="/shop" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '1rem 2rem',
            backgroundColor: 'var(--foreground)',
            color: 'var(--background)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontSize: '0.9rem',
            transition: 'opacity 0.2s'
          }}>
            Ver Coleção <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem' }}>Destaques</h2>
          <Link href="/shop" style={{ textDecoration: 'underline', fontSize: '0.9rem' }}>Ver todos</Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            Carregando produtos...
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {products.map((product) => (
              <Link href={`/shop/${product.id}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div>
                  <div style={{
                    backgroundColor: '#f5f5f5',
                    aspectRatio: '1/1',
                    marginBottom: '1rem',
                    position: 'relative'
                  }}>
                    {/* Product Image Placeholder */}
                  </div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* About Section */}
      <section style={{
        backgroundColor: '#D5C9BB',
        padding: '5rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1.5rem' }}>Sobre a Penina</h2>
          <p style={{ lineHeight: '1.8', color: '#555' }}>
            Acreditamos que a verdadeira sofisticação está na simplicidade. Nossas peças são criadas
            para serem extensões da sua personalidade, não apenas acessórios. Com acabamento impecável
            e design pensado para o dia a dia, a Penina é a escolha da mulher moderna.
          </p>
        </div>
      </section>
    </div>
  );
}
