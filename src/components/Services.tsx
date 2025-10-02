import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, Hotel, Calendar, Shield, Camera, Compass } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Best deals on flights to your dream destinations worldwide",
  },
  {
    icon: Hotel,
    title: "Hotel Reservations",
    description: "Handpicked accommodations from budget to luxury",
  },
  {
    icon: Calendar,
    title: "Tour Packages",
    description: "Customized itineraries tailored to your preferences",
  },
  {
    icon: Shield,
    title: "Travel Insurance",
    description: "Complete protection for worry-free adventures",
  },
  {
    icon: Camera,
    title: "Guided Tours",
    description: "Expert local guides for authentic experiences",
  },
  {
    icon: Compass,
    title: "Trip Planning",
    description: "Professional assistance from start to finish",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for the perfect journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
