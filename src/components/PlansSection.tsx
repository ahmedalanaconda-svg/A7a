import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const plans = [
  {
    name: 'BASIC',
    price: '$100',
    features: ['Smart workout plan', 'At home workouts'],
  },
  {
    name: 'PRO',
    price: '$150',
    features: ['Pro GYMS', 'Smart workout plan', 'At home workouts'],
  },
  {
    name: 'PREMIUM',
    price: '$300',
    features: ['ELITE Gyms & Classes', 'Pro GYMS', 'Smart workout plan', 'At home workouts', 'Personal Training'],
  },
];

const PlansSection = () => {
  const headingRef = useScrollAnimation();
  const contentRef = useScrollAnimation();

  return (
    <section id="plans" className="section bg-secondary/30">
      <h2 ref={headingRef} className="heading animate-on-scroll">
        Our <span>Plans</span>
      </h2>

      <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-zoom-on-scroll">
        {plans.map((plan, index) => (
          <div 
            key={index}
            className="bg-card rounded-2xl p-8 text-center border border-border hover:border-primary transition-all duration-500 hover:shadow-neon group"
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">{plan.name}</h3>
            <h2 className="mb-6">
              <span className="text-4xl font-bold text-primary">{plan.price}</span>
              <span className="text-muted-foreground">/Month</span>
            </h2>
            <ul className="mb-8 space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-muted-foreground">
                  {feature}
                </li>
              ))}
            </ul>
            <a 
              href="#" 
              className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-primary transition-colors duration-300 group-hover:gap-4"
            >
              Join Now
              <ArrowRight className="w-5 h-5 transition-transform duration-300" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlansSection;
