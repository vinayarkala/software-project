import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactSection = ({ onStartChat }) => {
  const contactInfo = [
    {
      icon: "MapPin",
      title: "Visit Our Salon",
      details: ["123 Beauty Boulevard", "Downtown District, NY 10001"],
      action: "Get Directions"
    },
    {
      icon: "Phone",
      title: "Call Us",
      details: ["(555) 123-SALON", "Mon-Sat: 9AM-8PM", "Sun: 10AM-6PM"],
      action: "Call Now"
    },
    {
      icon: "Mail",
      title: "Email Us",
      details: ["hello@saloncarepro.com", "We respond within 2 hours", "during business hours"],
      action: "Send Email"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 6:00 PM" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Have questions about our services or need help with booking? 
              We're here to help you every step of the way.
            </p>

            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              {contactInfo?.map((contact, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={contact?.icon} size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{contact?.title}</h3>
                    {contact?.details?.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                    <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                      {contact?.action}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Clock" size={20} className="mr-2 text-primary" />
                Business Hours
              </h3>
              <div className="space-y-2">
                {businessHours?.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-muted-foreground">{schedule?.day}</span>
                    <span className="font-medium text-foreground">{schedule?.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map and Quick Actions */}
          <div className="space-y-8">
            {/* Location Map */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="h-64 bg-muted relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="SalonCare Pro Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=40.7589,-73.9851&z=14&output=embed"
                  className="border-0"
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2">Our Location</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Conveniently located in the heart of downtown with easy parking and public transport access.
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="Navigation" size={16} className="mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Need Immediate Help?</h3>
              <div className="space-y-3">
                <Button 
                  variant="default" 
                  fullWidth
                  onClick={onStartChat}
                  className="justify-start"
                >
                  <Icon name="MessageCircle" size={16} className="mr-3" />
                  Start Live Chat
                </Button>
                <Button variant="outline" fullWidth className="justify-start">
                  <Icon name="Calendar" size={16} className="mr-3" />
                  Book Appointment
                </Button>
                <Button variant="outline" fullWidth className="justify-start">
                  <Icon name="Phone" size={16} className="mr-3" />
                  Call (555) 123-SALON
                </Button>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertCircle" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Emergency Cancellations</h4>
                  <p className="text-sm text-muted-foreground">
                    Need to cancel within 2 hours of your appointment? Call us directly at (555) 123-SALON for immediate assistance.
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

export default ContactSection;