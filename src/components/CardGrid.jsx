import React from 'react';
import './CardGrid.css';
import Card from './Card';

// استيراد الصور
import work1 from '../assets/work1.png';
import work2 from '../assets/work2.png';
import work3 from '../assets/work3.png';
import work4 from '../assets/work4.png';
import work5 from '../assets/work5.png';
import work6 from '../assets/work6.png';
import work7 from '../assets/work7.png';
import work8 from '../assets/work8.png';
import work9 from '../assets/work9.png';
import work10 from '../assets/work10.png';

const CardGrid = () => {
  // بيانات المشاريع
  const projects = [
    {
      id: 1,
      image: work1,
      title: "Chic Boutique",
      subtitle: "E-Commerce Platform for Fashion Hub",
      description: "We developed a visually stunning and user-friendly e-commerce platform for Chic Boutique, a renowned fashion retailer. The platform featured seamless product browsing, secure payment integration, and personalized recommendations.",
      link: "https://www.chicboutique.com",
      category: "E-Commerce"
    },
    {
      id: 2,
      image: work2,
      title: "HungryBites",
      subtitle: "Mobile App for Food Delivery Service",
      description: "HungryBites approached us to create a mobile app that streamlined their food delivery service. The app included features like real-time order tracking, easy menu customization, and secure payment options.",
      link: "https://www.hungrybites.com",
      category: "Mobile App"
    },
    {
      id: 3,
      image: work3,
      title: "SmartHome Pro",
      subtitle: "Collaborative smart home platform",
      description: "A comprehensive smart home management system with device control, scheduling, and integration capabilities. Monitor and control all your smart devices from one platform.",
      link: "https://www.smarthomepro.com",
      category: "IoT"
    },
    {
      id: 4,
      image: work4,
      title: "EduLearn Platform",
      subtitle: "Website Platform for Online Learning",
      description: "An engaging online learning platform offering courses, tutorials, and interactive resources. Enhanced education with interactive content and student engagement tools.",
      link: "https://www.edulearn.com",
      category: "Education"
    },
    {
      id: 5,
      image: work5,
      title: "MarketPro Analytics",
      subtitle: "Digital Marketing Strategy Platform",
      description: "Comprehensive digital marketing platform with analytics, automation, and campaign management tools. Reach target audiences and drive conversions effectively.",
      link: "https://www.marketpro.com",
      category: "Marketing"
    },
    {
      id: 6,
      image: work6,
      title: "SocialConnect",
      subtitle: "Social Media Integration Platform",
      description: "Platform for social media integration, sharing updates, and engaging with customers. Build brand loyalty and foster customer relationships.",
      link: "https://www.socialconnect.com",
      category: "Social Media"
    },
    {
      id: 7,
      image: work7,
      title: "TrackFlow",
      subtitle: "Product Tracking System",
      description: "Advanced product tracking system for monitoring performance and sales trends. Visualize product usage and generate detailed analytics reports.",
      link: "https://www.trackflow.com",
      category: "Analytics"
    },
    {
      id: 8,
      image: work8,
      title: "BusinessFlow",
      subtitle: "Business Process Management",
      description: "Streamline business processes with our comprehensive management system. Improve efficiency and effectiveness with automated workflows.",
      link: "https://www.businessflow.com",
      category: "BPM"
    },
    {
      id: 9,
      image: work9,
      title: "SubSync",
      subtitle: "Web/App Subscription Management",
      description: "Complete subscription management platform for web and mobile apps. Track subscriptions, manage payments, and update users with new offers.",
      link: "https://www.subsync.com",
      category: "Subscription"
    },
    {
      id: 10,
      image: work10,
      title: "OpenResponse",
      subtitle: "Design and Research System",
      description: "Platform for users to share ideas and feedback. Encourage collaboration and innovation in product development.",
      link: "https://www.openresponse.com",
      category: "Research"
    }
  ];

  return (
    <section className="card-grid-section" id="portfolio">
      <div className="container">
        <div className="grid-header">
  <h2 className="section-title">At Skyfall</h2>
  <p className="section-subtitle main-text">
    We have had the privilege of working with a diverse range of clients and delivering exceptional digital products that drive success.
  </p>
  
  {/* البوكس الجديد */}
  <div className="notable-works-box">
    <p className="notable-works-text">
      Here are examples of our notable works:
    </p>
  </div>
</div>
        
        <div className="card-grid">
          {projects.map(project => (
            <Card
              key={project.id}
              image={project.image}
              title={project.title}
              subtitle={project.subtitle}
              description={project.description}
              link={project.link}
              category={project.category}
            />
          ))}
        </div>
        
        
      </div>
    </section>
  );
};

export default CardGrid;