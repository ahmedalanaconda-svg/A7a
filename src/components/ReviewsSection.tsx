import { Star } from 'lucide-react';
import client1 from '@/assets/client1.jpg';
import client2 from '@/assets/client2.jpg';
import client3 from '@/assets/client3.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const reviews = [
  {
    image: client1,
    name: 'John',
    text: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius reiciendis consequatur officia recusandae porro at?',
  },
  {
    image: client2,
    name: 'Zyad Mhmoued',
    text: 'اخويا ابوياسين من احسن الكابتن وافضل جيم كدا كدا',
  },
  {
    image: client3,
    name: 'David',
    text: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius reiciendis consequatur officia recusandae porro at?',
  },
];

const ReviewsSection = () => {
  const headingRef = useScrollAnimation();
  const contentRef = useScrollAnimation();

  return (
    <section id="reviews" className="section">
      <h2 ref={headingRef} className="heading animate-on-scroll">
        Client <span>Reviews</span>
      </h2>

      <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-zoom-on-scroll">
        {reviews.map((review, index) => (
          <div 
            key={index}
            className="bg-card rounded-2xl p-8 text-center border border-border hover:border-primary transition-all duration-500 hover:shadow-neon"
          >
            <img 
              src={review.image} 
              alt={review.name}
              className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-primary"
            />
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <h2 className="text-xl font-bold text-foreground mb-4">{review.name}</h2>
            <p className="text-muted-foreground">{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
