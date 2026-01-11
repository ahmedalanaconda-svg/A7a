import heroImage from '@/assets/hero.png';
import TypedText from './TypedText';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const HeroSection = () => {
  const contentRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section id="home" className="section flex flex-col-reverse md:flex-row items-center justify-between gap-12 pt-32">
      <div ref={contentRef} className="flex-1 text-center md:text-left animate-zoom-on-scroll">
        <h3 className="text-2xl md:text-3xl font-medium text-foreground mb-2">Build Your</h3>
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">Dream Physique</h1>
        <h3 className="text-2xl md:text-3xl font-medium mb-6">
          <TypedText 
            strings={['Physical Fitness', 'Weight Gain', 'Strength Training', 'Fat Lose', 'Weightlifting']} 
            typeSpeed={100}
            backSpeed={50}
          />
        </h3>
        <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto md:mx-0">
          Lorem ipsum dolor sit, bus earum, aliquam ipsa repellat iusto esse laudantium animi vitae consectetur obcaecati.
        </p>
        <a href="#plans" className="btn">Join Us</a>
      </div>

      <div ref={imageRef} className="flex-1 flex justify-center animate-zoom-on-scroll">
        <img 
          src={heroImage} 
          alt="Hero" 
          className="w-full max-w-md md:max-w-lg object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;
