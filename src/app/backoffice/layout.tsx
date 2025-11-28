import Link from "next/link";
import { LayoutDashboard, Package, LogOut } from "lucide-react";

export default function BackofficeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
            {/* Sidebar */}
            <aside style={{
                width: '250px',
                backgroundColor: '#fff',
                borderRight: '1px solid #eee',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>PENINA</h2>
                    <span style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Backoffice</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <Link href="/backoffice/dashboard" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.8rem',
                        padding: '0.8rem',
                        borderRadius: '4px',
                        color: '#333',
                        textDecoration: 'none',
                        fontSize: '0.95rem'
                    }}>
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link href="/backoffice/products" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.8rem',
                        padding: '0.8rem',
                        borderRadius: '4px',
                        color: '#333',
                        textDecoration: 'none',
                        fontSize: '0.95rem'
                    }}>
                        <Package size={18} /> Produtos
                    </Link>
                </nav>

                <Link href="/backoffice/login" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    padding: '0.8rem',
                    color: '#d32f2f',
                    marginTop: 'auto',
                    fontSize: '0.95rem'
                }}>
                    <LogOut size={18} /> Sair
                </Link>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                {children}
            </main>
        </div>
    );
}
