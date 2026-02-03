import React from 'react';
import './Card.css';

const Card = ({ 
  image, 
  title, 
  subtitle, 
  description, 
  link, 
  category 
}) => {
  return (
    <div className="card">
      {/* صورة البطاقة */}
      <div className="card-image">
        <img src={image} alt={title} />
        {/* شارة التصنيف */}
        {category && <span className="card-category">{category}</span>}
      </div>
      
      {/* محتوى البطاقة */}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <h4 className="card-subtitle">{subtitle}</h4>
        <p className="card-description">{description}</p>
        
        {/* رابط البطاقة */}
        <div className="card-footer">
          <a 
            href={link} 
            className="card-link" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            {link.replace('https://', '')}
            <span className="link-arrow">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;