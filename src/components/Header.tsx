import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>ARCH.</a>
                </div>

                <nav className={`nav-desktop ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    <ul>
                        <li><a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>Início</a></li>
                        <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>O Estúdio</a></li>
                        <li><a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)}>Projetos</a></li>
                        <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a></li>
                        <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contato</a></li>
                    </ul>
                </nav>

                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    );
};

export default Header;
