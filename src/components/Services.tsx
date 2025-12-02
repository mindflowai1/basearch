import { PenTool, Ruler, Home } from 'lucide-react';
import './Services.css';

const Services = () => {
    const services = [
        {
            icon: <Home size={40} />,
            title: "Design de Interiores Residencial",
            description: "Ambientes personalizados que refletem sua essência e elevam seu estilo de vida com sofisticação e funcionalidade."
        },
        {
            icon: <PenTool size={40} />,
            title: "Projetos Corporativos",
            description: "Espaços comerciais estratégicos que impulsionam produtividade e transmitem a identidade da sua marca."
        },
        {
            icon: <Ruler size={40} />,
            title: "Consultoria Especializada",
            description: "Orientação profissional em cada etapa do projeto, da concepção à execução, garantindo excelência em cada detalhe."
        }
    ];

    return (
        <section id="services" className="section services">
            <div className="container">
                <div className="section-header">
                    <h2>Serviços Exclusivos</h2>
                    <p>Soluções personalizadas para transformar seus espaços em ambientes extraordinários</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
