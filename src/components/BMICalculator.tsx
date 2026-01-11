import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const BMICalculator = () => {
  const headingRef = useScrollAnimation();
  const contentRef = useScrollAnimation();
  
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);
    
    if (heightNum > 0 && weightNum > 0) {
      // Height in cm, convert to meters
      const heightInMeters = heightNum / 100;
      const bmiValue = weightNum / (heightInMeters * heightInMeters);
      setBmi(Math.round(bmiValue * 10) / 10);
      
      // Determine category
      if (bmiValue < 18.5) {
        setCategory('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setCategory('Normal weight');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  };

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight':
        return 'text-blue-400';
      case 'Normal weight':
        return 'text-primary';
      case 'Overweight':
        return 'text-yellow-400';
      case 'Obese':
        return 'text-destructive';
      default:
        return 'text-foreground';
    }
  };

  return (
    <section id="bmi" className="section">
      <h2 ref={headingRef} className="heading animate-on-scroll">
        BMI <span>Calculator</span>
      </h2>

      <div ref={contentRef} className="max-w-2xl mx-auto animate-zoom-on-scroll">
        <div className="bg-card rounded-2xl p-8 border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Calculator className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Calculate Your BMI</h3>
              <p className="text-muted-foreground text-sm">Body Mass Index Calculator</p>
            </div>
          </div>

          <form onSubmit={calculateBMI} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="height" className="block text-foreground font-medium mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="e.g., 175"
                  min="50"
                  max="300"
                  required
                />
              </div>

              <div>
                <label htmlFor="weight" className="block text-foreground font-medium mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  id="weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="e.g., 70"
                  min="20"
                  max="500"
                  required
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" className="flex-1 btn">
                Calculate BMI
              </button>
              <button
                type="button"
                onClick={resetCalculator}
                className="px-6 py-4 border border-border rounded-full text-foreground font-semibold hover:border-primary hover:text-primary transition-all duration-300"
              >
                Reset
              </button>
            </div>
          </form>

          {bmi !== null && (
            <div className="mt-8 p-6 bg-muted rounded-xl text-center">
              <p className="text-muted-foreground mb-2">Your BMI is</p>
              <p className="text-5xl font-bold text-primary mb-2">{bmi}</p>
              <p className={`text-xl font-semibold ${getCategoryColor()}`}>{category}</p>
              
              <div className="mt-6 grid grid-cols-4 gap-2 text-xs">
                <div className="p-2 rounded bg-blue-500/20 text-blue-400">
                  <p className="font-bold">&lt;18.5</p>
                  <p>Underweight</p>
                </div>
                <div className="p-2 rounded bg-primary/20 text-primary">
                  <p className="font-bold">18.5-24.9</p>
                  <p>Normal</p>
                </div>
                <div className="p-2 rounded bg-yellow-500/20 text-yellow-400">
                  <p className="font-bold">25-29.9</p>
                  <p>Overweight</p>
                </div>
                <div className="p-2 rounded bg-destructive/20 text-destructive">
                  <p className="font-bold">&gt;30</p>
                  <p>Obese</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
