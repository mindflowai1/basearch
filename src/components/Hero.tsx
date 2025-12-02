import { ArrowRight } from 'lucide-react';
import { images } from '../assets/images/images';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <img src={images.hero} alt="Arquitetura Moderna" />
                <div className="overlay"></div>
            </div>
            <div className="container hero-content">
                <h1 className="fade-in-up">
                    Transforme Seu Espaço em Uma <span className="highlight">Obra de Arte</span>
                </h1>
                <p className="fade-in-up delay-1">
                    Design de interiores exclusivo para quem busca sofisticação, personalidade e ambientes que inspiram
                </p>
                <a href="#contact" className="hero-cta fade-in-up delay-2">
                    <span className="cta-text">Solicite uma Consultoria Gratuita</span>
                    <span className="cta-icon">
                        <ArrowRight size={22} />
                    </span>
                </a>
            </div>
        </section>
    );
};

export default Hero;
