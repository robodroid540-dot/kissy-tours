import { Button } from "@/components/ui/button";
import { MapPin, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-beach.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-secondary/80" />
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in">
          Discover Your Next Adventure
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Explore breathtaking destinations with KiSSY tours. Your journey to unforgettable experiences starts here.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="hero" size="lg" className="gap-2">
            <Calendar className="h-5 w-5" />
            Plan Your Trip
          </Button>
          <Button variant="secondary" size="lg" className="gap-2">
            <MapPin className="h-5 w-5" />
            Explore Destinations
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
            <div className="text-3xl font-bold text-primary-foreground mb-2">500+</div>
            <div className="text-primary-foreground/80">Happy Travelers</div>
          </div>
          <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
            <div className="text-3xl font-bold text-primary-foreground mb-2">50+</div>
            <div className="text-primary-foreground/80">Destinations</div>
          </div>
          <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
            <div className="text-3xl font-bold text-primary-foreground mb-2">10+</div>
            <div className="text-primary-foreground/80">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
