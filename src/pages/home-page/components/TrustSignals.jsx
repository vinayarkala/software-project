import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const certifications = [
  {
    name: "SSL Secured",
    icon: "Shield",
    description: "256-bit encryption"
  },
  {
    name: "Secure Payments",
    icon: "CreditCard",
    description: "Stripe protected"
  },
  {
    name: "Licensed Professionals",
    icon: "Award",
    description: "Certified stylists"
  },
  {
    name: "Satisfaction Guarantee",
    icon: "CheckCircle",
    description: "100% guaranteed"
  }];


  const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Regular Client",
    content: "The best salon experience I\'ve ever had! The staff is incredibly professional and the results exceeded my expectations. I\'ve been coming here for over a year now.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    avatarAlt: "Professional headshot of smiling blonde woman in white blazer against neutral background"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Loyalty Member",
    content: "Amazing service and great value through their loyalty program. The online booking system is so convenient, and I love earning rewards with every visit.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1724128195747-dd25cba7860f",
    avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit smiling at camera"
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "New Client",
    content: "I was nervous about trying a new salon, but the consultation process was thorough and the results were perfect. Definitely found my new go-to place!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
    avatarAlt: "Professional headshot of Asian woman with long black hair in business attire smiling warmly"
  }];


  const stats = [
  { number: "500+", label: "Happy Clients" },
  { number: "4.9", label: "Average Rating" },
  { number: "5+", label: "Years Experience" },
  { number: "15+", label: "Expert Stylists" }];


  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="mb-16">
          <h2 className="text-2xl lg:text-3xl font-bold text-center text-foreground mb-8">
            Your Trust & Safety Matter
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) =>
            <div key={index} className="text-center p-6 bg-card border border-border rounded-xl">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{cert?.name}</h3>
                <p className="text-sm text-muted-foreground">{cert?.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats?.map((stat, index) =>
            <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                  {stat?.number}
                </div>
                <div className="text-muted-foreground font-medium">{stat?.label}</div>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-center text-foreground mb-12">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) =>
            <div key={testimonial?.id} className="bg-card border border-border rounded-xl p-6">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) =>
                <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
                )}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial?.content}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.avatarAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial?.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial?.role}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default TrustSignals;