import { Send } from 'lucide-react';
import { images } from '../assets/images/images';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-grid">
                <div className="contact-image-side" style={{ backgroundImage: `url(${images.contact})` }}>
                    <div className="image-overlay"></div>
                    <div className="contact-info-overlay">
                        <h2>Vamos Criar Seu Projeto dos Sonhos?</h2>
                        <p>Agende uma consultoria gratuita e descubra como podemos transformar seus ambientes em espaços extraordinários.</p>
                        <div className="contact-details-overlay">
                            <div className="detail-item">
                                <span className="detail-label">E-mail</span>
                                <a href="mailto:reisinteriores10@gmail.com">reisinteriores10@gmail.com</a>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">WhatsApp</span>
                                <a href="tel:+5531999317472">(31) 99931-7472</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-side">
                    <div className="form-wrapper">
                        <h3>Solicite Sua Consultoria</h3>
                        <p className="form-description">Preencha o formulário e entraremos em contato em até 24 horas.</p>

                        <form className="modern-form">
                            <div className="input-group">
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="modern-input"
                                    placeholder=" "
                                />
                                <label htmlFor="name" className="floating-label">Nome Completo</label>
                            </div>

                            <div className="input-group">
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="modern-input"
                                    placeholder=" "
                                />
                                <label htmlFor="email" className="floating-label">E-mail</label>
                            </div>

                            <div className="input-group">
                                <input
                                    type="tel"
                                    id="phone"
                                    required
                                    className="modern-input"
                                    placeholder=" "
                                />
                                <label htmlFor="phone" className="floating-label">Telefone / WhatsApp</label>
                            </div>

                            <div className="input-group">
                                <textarea
                                    id="message"
                                    required
                                    className="modern-input modern-textarea"
                                    rows={5}
                                    placeholder=" "
                                ></textarea>
                                <label htmlFor="message" className="floating-label">Conte-nos sobre seu projeto</label>
                            </div>

                            <button type="submit" className="modern-submit">
                                <span>Solicitar Consultoria Gratuita</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
