import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import PlansSection from '@/components/PlansSection';
import ReviewsSection from '@/components/ReviewsSection';
import BMICalculator from '@/components/BMICalculator';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <PlansSection />
      <ReviewsSection />
      <BMICalculator />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
