import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { images } from '../assets/images/images';
import './Testimonials.css';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const testimonials = [
        {
            quote: "A Andréia transformou completamente nossa casa. Cada cômodo reflete nossa personalidade de forma única. O resultado superou todas as expectativas!",
            author: "Mariana Santos",
            role: "Cliente Residencial Premium",
            image: images.clients[0]
        },
        {
            quote: "Profissionalismo e criatividade em cada detalhe. O escritório ficou exatamente como sonhávamos: funcional, elegante e inspirador para toda equipe.",
            author: "Roberto Almeida",
            role: "CEO - Empresa de Tecnologia",
            image: images.clients[1]
        },
        {
            quote: "Trabalhar com a Reis Interiores foi uma experiência incrível. Atenção aos detalhes, cuidado com nossos gostos e um resultado simplesmente perfeito.",
            author: "Juliana Costa",
            role: "Moradora - Condomínio de Luxo",
            image: images.clients[2]
        },
        {
            quote: "A transformação do nosso apartamento foi além do que imaginávamos. Cada espaço tem sua personalidade e funcionalidade impecável. Recomendo demais!",
            author: "Carlos Eduardo",
            role: "Cliente Residencial",
            image: images.clients[3]
        },
        {
            quote: "Expertise, bom gosto e dedicação. A Andréia entendeu perfeitamente nossa visão e entregou um projeto que nos emociona todos os dias.",
            author: "Fernanda Lima",
            role: "Proprietária - Residência de Alto Padrão",
            image: images.clients[4]
        }
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, testimonials.length]);

    const goToPrevious = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const goToNext = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <section className="section testimonials">
            <div className="container">
                <div className="section-header">
                    <h2>O Que Nossos Clientes Dizem</h2>
                    <p>Depoimentos reais de quem confiou em nosso trabalho</p>
                </div>

                <div className="testimonial-carousel">
                    <button className="carousel-btn prev" onClick={goToPrevious} aria-label="Anterior">
                        <ChevronLeft size={32} />
                    </button>

                    <div className="testimonial-track">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className={`testimonial-slide ${index === currentIndex ? 'active' : ''} ${index === (currentIndex - 1 + testimonials.length) % testimonials.length ? 'prev' : ''
                                    } ${index === (currentIndex + 1) % testimonials.length ? 'next' : ''}`}
                            >
                                <div className="quote-icon">
                                    <Quote size={48} />
                                </div>
                                <blockquote className="testimonial-quote">
                                    "{testimonial.quote}"
                                </blockquote>
                                <div className="testimonial-author">
                                    <img src={testimonial.image} alt={testimonial.author} className="author-image" />
                                    <div className="author-info">
                                        <h4>{testimonial.author}</h4>
                                        <p>{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-btn next" onClick={goToNext} aria-label="Próximo">
                        <ChevronRight size={32} />
                    </button>
                </div>

                <div className="carousel-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => {
                                setIsAutoPlaying(false);
                                setCurrentIndex(index);
                            }}
                            aria-label={`Ir para depoimento ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
