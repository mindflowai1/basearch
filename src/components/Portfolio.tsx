import { images } from '../assets/images/images';
import './Portfolio.css';

const Portfolio = () => {
    const projects = [
        {
            image: images.portfolio[0],
            title: "Living Contemporâneo",
            location: "Projeto Residencial",
            category: "Interiores"
        },
        {
            image: images.portfolio[1],
            title: "Ambiente Minimalista",
            location: "Design de Interiores",
            category: "Residencial"
        },
        {
            image: images.portfolio[2],
            title: "Suíte Master de Luxo",
            location: "Alto Padrão",
            category: "Interiores"
        },
        {
            image: images.portfolio[3],
            title: "Cozinha Premium Funcional",
            location: "Residência Moderna",
            category: "Interiores"
        },
        {
            image: images.portfolio[4],
            title: "Sala de Jantar Sofisticada",
            location: "Projeto Exclusivo",
            category: "Interiores"
        },
        {
            image: images.portfolio[5],
            title: "Espaço Integrado",
            location: "Design Personalizado",
            category: "Interiores"
        }
    ];

    return (
        <section id="portfolio" className="section portfolio">
            <div className="container">
                <div className="section-header">
                    <h2>Projetos que Inspiram</h2>
                    <p>Conheça alguns dos ambientes exclusivos que transformamos em realidade</p>
                </div>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="portfolio-card animate-on-scroll"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="card-image">
                                <img src={project.image} alt={project.title} />
                                <div className="card-overlay">
                                    <span className="view-project">Ver Detalhes</span>
                                </div>
                            </div>
                            <div className="card-info">
                                <h3>{project.title}</h3>
                                <div className="card-meta">
                                    <span>{project.location}</span>
                                    <span className="separator">•</span>
                                    <span>{project.category}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="portfolio-footer">
                    <a href="#contact" className="btn btn-outline">Solicite Seu Projeto Personalizado</a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
