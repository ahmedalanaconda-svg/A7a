import image1 from '@/assets/image1.jpg';
import image2 from '@/assets/image2.jpg';
import image3 from '@/assets/image3.jpg';
import image4 from '@/assets/image4.jpg';
import image5 from '@/assets/image5.jpg';
import aboutImage from '@/assets/about.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  { image: image1, title: 'Physical Fitness' },
  { image: image2, title: 'Weight Gain' },
  { image: image3, title: 'Strength Training' },
  { image: image4, title: 'Fat Lose' },
  { image: image5, title: 'Weightlifting' },
  { image: aboutImage, title: 'Running' },
];

const ServicesSection = () => {
  const headingRef = useScrollAnimation();
  const contentRef = useScrollAnimation();

  return (
    <section id="services" className="section bg-secondary/30">
      <h2 ref={headingRef} className="heading animate-on-scroll">
        Our <span>Services</span>
      </h2>

      <div 
        ref={contentRef} 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-zoom-on-scroll"
      >
        {services.map((service, index) => (
          <div 
            key={index}
            className="group relative overflow-hidden rounded-2xl cursor-pointer"
          >
            <img 
              src={service.image} 
              alt={service.title}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent flex items-end justify-center p-6">
              <h4 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
