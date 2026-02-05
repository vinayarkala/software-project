import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FeaturedServices = ({ onServiceSelect }) => {
  const featuredServices = [
  {
    id: 1,
    name: "Premium Hair Cut & Style",
    description: "Professional haircut with personalized styling consultation and premium product application",
    price: 85,
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1647462741268-e5724e5886c0",
    alt: "Professional hairstylist cutting brunette woman\'s hair with scissors in modern salon chair",
    popular: true,
    category: "Hair"
  },
  {
    id: 2,
    name: "Luxury Facial Treatment",
    description: "Deep cleansing facial with hydrating mask, exfoliation, and anti-aging serum application",
    price: 120,
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1722350766824-f8520e9676ac",
    alt: "Woman receiving relaxing facial treatment with cucumber slices on eyes in spa setting",
    popular: false,
    category: "Skincare"
  },
  {
    id: 3,
    name: "Gel Manicure & Pedicure",
    description: "Complete nail care with gel polish application, cuticle treatment, and hand massage",
    price: 65,
    duration: "75 min",
    image: "https://images.unsplash.com/photo-1682103341003-1bec4d04aa24",
    alt: "Close-up of hands receiving professional manicure with pink nail polish application",
    popular: true,
    category: "Nails"
  },
  {
    id: 4,
    name: "Hair Color & Highlights",
    description: "Professional hair coloring service with consultation, color matching, and glossing treatment",
    price: 150,
    duration: "120 min",
    image: "https://images.unsplash.com/photo-1612379172887-070d61c2c9c2",
    alt: "Hairstylist applying blonde highlights to woman\'s brown hair using foil technique in salon",
    popular: false,
    category: "Hair"
  },
  {
    id: 5,
    name: "Eyebrow Shaping & Tint",
    description: "Precision eyebrow shaping with professional tinting for enhanced natural beauty",
    price: 45,
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1733145820300-7dd18abe1699",
    alt: "Professional beautician shaping woman\'s eyebrows with tweezers in clean salon environment",
    popular: true,
    category: "Beauty"
  },
  {
    id: 6,
    name: "Deep Tissue Massage",
    description: "Therapeutic massage targeting muscle tension with aromatherapy oils and relaxation techniques",
    price: 95,
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1630595632518-8217c0bceb8f",
    alt: "Relaxing spa massage therapy session with woman lying on massage table with towels",
    popular: false,
    category: "Wellness"
  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular treatments designed to enhance your natural beauty 
            and provide the ultimate relaxation experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices?.map((service) =>
          <div
            key={service?.id}
            className="group bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">

              {/* Service Image */}
              <div className="relative overflow-hidden h-48">
                <Image
                src={service?.image}
                alt={service?.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                {service?.popular &&
              <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Popular
                  </div>
              }
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-md">
                  <span className="text-xs font-medium text-muted-foreground">{service?.category}</span>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service?.description}
                  </p>
                </div>

                {/* Service Details */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{service?.duration}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">${service?.price}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                variant="outline"
                fullWidth
                onClick={() => onServiceSelect(service)}
                className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">

                  Book Service
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* View All Services */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg" onClick={() => onServiceSelect(null)}>
            View All Services
          </Button>
        </div>
      </div>
    </section>);

};

export default FeaturedServices;