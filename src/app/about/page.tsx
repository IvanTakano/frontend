export default function About() {
    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.5rem',
                marginBottom: '2rem',
                textAlign: 'center'
            }}>
                Sobre a Penina
            </h1>

            <div style={{ lineHeight: '1.8', color: '#555', fontSize: '1.05rem' }}>
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.8rem',
                        marginBottom: '1rem',
                        color: '#333'
                    }}>
                        Nossa História
                    </h2>
                    <p style={{ marginBottom: '1rem' }}>
                        A Penina nasceu da paixão por criar peças que transcendem o conceito de acessório.
                        Acreditamos que cada joia conta uma história e reflete a personalidade única de quem a usa.
                    </p>
                    <p>
                        Com design atemporal e acabamento impecável, nossas semijoias são criadas para
                        acompanhar a mulher moderna em todos os momentos da sua vida.
                    </p>
                </section>

                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.8rem',
                        marginBottom: '1rem',
                        color: '#333'
                    }}>
                        Nossos Valores
                    </h2>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Simplicidade bem-feita:</strong> Acreditamos que a verdadeira sofisticação está nos detalhes.
                        </li>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Qualidade:</strong> Utilizamos apenas materiais de alta qualidade com banho de ouro 18k.
                        </li>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Autenticidade:</strong> Cada peça é pensada para realçar a beleza natural de quem a usa.
                        </li>
                    </ul>
                </section>

                <section style={{
                    backgroundColor: '#f9f9f9',
                    padding: '2rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                }}>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.8rem',
                        marginBottom: '1rem',
                        color: '#333'
                    }}>
                        Garantia e Qualidade
                    </h2>
                    <p style={{ marginBottom: '0.5rem' }}>✓ Garantia de 1 ano no banho</p>
                    <p style={{ marginBottom: '0.5rem' }}>✓ Frete grátis para compras acima de R$ 300</p>
                    <p>✓ Troca facilitada em até 30 dias</p>
                </section>
            </div>
        </div>
    );
}
