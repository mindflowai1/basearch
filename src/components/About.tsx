import { ArrowRight, Award, Users, Sparkles } from 'lucide-react';
import { images } from '../assets/images/images';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="about-background"></div>
            <div className="container about-container">
                <div className="about-image-side">
                    <div className="image-frame">
                        <img
                            src={images.about}
                            alt="Andréia Reis - Designer de Interiores"
                            className="about-image-portrait"
                        />
                    </div>
                    <div className="image-caption">
                        <h3>Andréia Reis</h3>
                        <p>Designer de Interiores</p>
                        <span className="brand-tag">Reis Interiores</span>
                    </div>
                </div>

                <div className="about-content-side">
                    <div className="section-label">Conheça a Designer</div>
                    <h2>
                        Criando Ambientes que
                        <span className="highlight-text"> Contam Sua História</span>
                    </h2>

                    <p className="lead-text">
                        Com paixão por cores, luz e formas, meu compromisso é criar ambientes únicos que contam
                        sua história e refletem sua personalidade. Cada projeto é uma jornada de descoberta,
                        onde transformo sonhos em realidade através do design intencional.
                    </p>

                    <div className="philosophy-grid">
                        <div className="philosophy-item">
                            <div className="icon-box">
                                <Sparkles size={28} />
                            </div>
                            <div>
                                <h3>Personalização Absoluta</h3>
                                <p>Cada espaço é pensado exclusivamente para você, respeitando seu estilo e necessidades únicas.</p>
                            </div>
                        </div>

                        <div className="philosophy-item">
                            <div className="icon-box">
                                <Award size={28} />
                            </div>
                            <div>
                                <h3>Excelência Comprovada</h3>
                                <p>Anos de experiência transformando projetos residenciais e corporativos com resultados extraordinários.</p>
                            </div>
                        </div>

                        <div className="philosophy-item">
                            <div className="icon-box">
                                <Users size={28} />
                            </div>
                            <div>
                                <h3>Parceria em Cada Etapa</h3>
                                <p>Acompanhamento personalizado desde a primeira ideia até a entrega final do seu projeto.</p>
                            </div>
                        </div>
                    </div>

                    <a href="#contact" className="cta-link">
                        Vamos Conversar Sobre Seu Projeto
                        <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default About;
