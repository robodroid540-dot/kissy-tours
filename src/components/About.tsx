import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const About = () => {
  const highlights = [
    "10+ years of travel expertise",
    "500+ satisfied customers",
    "50+ destinations worldwide",
    "24/7 customer support",
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About KiSSY tours
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              We are passionate about creating unforgettable travel experiences. With over a decade of expertise, 
              we've helped hundreds of travelers discover the world's most beautiful destinations.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our mission is to make your travel dreams come true with personalized service, expert guidance, 
              and carefully curated destinations that match your unique preferences.
            </p>
            
            <div className="space-y-3 mb-8">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">Learn More</Button>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-secondary p-1">
              <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-bold text-primary mb-4">10+</div>
                  <div className="text-2xl font-semibold mb-2">Years of Excellence</div>
                  <p className="text-muted-foreground">
                    Creating memorable journeys since 2014
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
