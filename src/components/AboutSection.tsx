import aboutImage from '@/assets/about.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const AboutSection = () => {
  const imageRef = useScrollAnimation();
  const contentRef = useScrollAnimation();

  return (
    <section id="about" className="section flex flex-col md:flex-row items-center gap-12">
      <div ref={imageRef} className="flex-1 animate-zoom-on-scroll">
        <img 
          src={aboutImage} 
          alt="About" 
          className="w-full max-w-lg rounded-2xl shadow-2xl object-cover"
        />
      </div>

      <div ref={contentRef} className="flex-1 animate-on-scroll">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
          Why Choose Us?
        </h2>
        <p className="text-muted-foreground text-lg mb-4">
          Our diverse membership base creates a friendly and supportive atmosphere, where you can make friends and stay motivated.
        </p>
        <p className="text-muted-foreground text-lg mb-4">
          Unlock your potential with our expert Personal Trainers.
        </p>
        <p className="text-muted-foreground text-lg mb-4">
          Elevate your fitness with practice sessions.
        </p>
        <p className="text-muted-foreground text-lg mb-8">
          We provide Supportive management, for your fitness success.
        </p>
        <a href="#plans" className="btn">Book A Free Class</a>
      </div>
    </section>
  );
};

export default AboutSection;
