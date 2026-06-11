import React, { useState } from 'react';
import './ModernCard.css';

const ModernCard: React.FC = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="modern-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={`card-fill ${isHovered ? 'active' : ''}`}></div>
            
            <div className="card-content">
                <div className="card-header">
                    <h2 className="card-name">Yashvardhan Ojha</h2>
                    <p className="card-designation">ML Engineer & Full Stack Developer</p>
                    <div className="card-divider"></div>
                </div>

                <div className="card-image-container">
                    <div className="curved-accent"></div>
                    <img 
                        src="/yash.jpg" 
                        alt="Yashvardhan Ojha" 
                        className="card-portrait"
                    />
                </div>
            </div>
        </div>
    );
};

export default ModernCard;
