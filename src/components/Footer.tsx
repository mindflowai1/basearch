import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    <h2>ARCH.</h2>
                </div>
                <div className="footer-links">
                    <a href="#">Instagram</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Pinterest</a>
                </div>
                <div className="footer-copyright">
                    <p>&copy; 2025 MindFlow. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
