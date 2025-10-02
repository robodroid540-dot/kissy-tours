import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star } from "lucide-react";
import mountainsImage from "@/assets/destination-mountains.jpg";
import cultureImage from "@/assets/destination-culture.jpg";
import islandImage from "@/assets/destination-island.jpg";

const destinations = [
  {
    title: "Mountain Adventures",
    location: "Swiss Alps",
    description: "Experience breathtaking peaks and alpine beauty",
    rating: 4.9,
    price: "From $1,299",
    image: mountainsImage,
  },
  {
    title: "Cultural Heritage",
    location: "Ancient Temples",
    description: "Discover rich history and ancient wonders",
    rating: 4.8,
    price: "From $899",
    image: cultureImage,
  },
  {
    title: "Tropical Paradise",
    location: "Maldives",
    description: "Relax in luxury overwater bungalows",
    rating: 5.0,
    price: "From $2,499",
    image: islandImage,
  },
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Featured Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked locations that will take your breath away
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card key={destination.title} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="font-semibold">{destination.rating}</span>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle>{destination.title}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {destination.location}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground">{destination.description}</p>
              </CardContent>
              
              <CardFooter className="flex justify-between items-center">
                <span className="text-lg font-bold text-primary">{destination.price}</span>
                <Button variant="hero">Explore</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
