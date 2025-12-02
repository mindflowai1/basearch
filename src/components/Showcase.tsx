import { useState } from 'react';
import { images } from '../assets/images/images';
import './Showcase.css';

const Showcase = () => {
    const [activeId, setActiveId] = useState(0);

    const items = [
        { id: 0, title: "Residencial", image: images.showcase[0] },
        { id: 1, title: "Comercial", image: images.showcase[1] },
        { id: 2, title: "Corporativo", image: images.showcase[2] },
        { id: 3, title: "Urbanismo", image: images.showcase[3] },
    ];

    return (
        <section className="showcase">
            <div className="showcase-container">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={`showcase-item ${activeId === item.id ? 'active' : ''}`}
                        onMouseEnter={() => setActiveId(item.id)}
                        style={{ backgroundImage: `url(${item.image})` }}
                    >
                        <div className="showcase-content">
                            <h3>{item.title}</h3>
                        </div>
                        <div className="showcase-overlay"></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Showcase;
