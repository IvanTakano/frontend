export default function Footer() {
    return (
        <footer style={{
            padding: '4rem 2rem',
            backgroundColor: '#73645F',
            marginTop: '4rem',
            textAlign: 'center',
            fontSize: '0.85rem',
            color: '#ffffff'
        }}>
            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#ffffff', marginBottom: '1rem' }}>PENINA</h3>
                <p>Simplicidade bem-feita.</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">Contato</a>
            </div>
            <p>&copy; {new Date().getFullYear()} Penina Semijoias. Todos os direitos reservados.</p>
        </footer>
    );
}
