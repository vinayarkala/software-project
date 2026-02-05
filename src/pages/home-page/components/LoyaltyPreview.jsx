import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoyaltyPreview = ({ onJoinProgram }) => {
  const loyaltyTiers = [
    {
      name: "Bronze",
      color: "bg-amber-600",
      textColor: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      icon: "Award",
      benefits: ["5% cashback", "Birthday discount", "Priority booking"],
      requirement: "0-$500 spent"
    },
    {
      name: "Silver",
      color: "bg-gray-400",
      textColor: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
      icon: "Medal",
      benefits: ["10% cashback", "Free consultation", "Exclusive events"],
      requirement: "$500-$1500 spent",
      popular: true
    },
    {
      name: "Gold",
      color: "bg-yellow-500",
      textColor: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      icon: "Crown",
      benefits: ["15% cashback", "VIP treatment", "Personal stylist"],
      requirement: "$1500-$3000 spent"
    },
    {
      name: "Platinum",
      color: "bg-purple-600",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      icon: "Gem",
      benefits: ["20% cashback", "Concierge service", "Exclusive products"],
      requirement: "$3000+ spent"
    }
  ];

  const referralRewards = [
    { referrals: "1-5", reward: "5%", description: "Earn 5% bonus on each referral" },
    { referrals: "6-15", reward: "10%", description: "Earn 10% bonus on each referral" },
    { referrals: "16+", reward: "15%", description: "Earn 15% bonus on each referral" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Join Our Loyalty Program
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Earn rewards with every visit and unlock exclusive benefits as you progress through our tier system.
          </p>
        </div>

        {/* Loyalty Tiers */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center text-foreground mb-8">
            Loyalty Tiers & Benefits
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loyaltyTiers?.map((tier, index) => (
              <div 
                key={index}
                className={`relative p-6 rounded-xl border-2 ${tier?.borderColor} ${tier?.bgColor} ${
                  tier?.popular ? 'ring-2 ring-primary ring-offset-2' : ''
                }`}
              >
                {tier?.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-4">
                  <div className={`w-12 h-12 ${tier?.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Icon name={tier?.icon} size={24} color="white" />
                  </div>
                  <h4 className={`text-xl font-bold ${tier?.textColor}`}>{tier?.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{tier?.requirement}</p>
                </div>

                <ul className="space-y-2">
                  {tier?.benefits?.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-sm">
                      <Icon name="Check" size={16} className="text-success mr-2 flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Program */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center text-foreground mb-8">
            Referral Rewards Program
          </h3>
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {referralRewards?.map((reward, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent">{reward?.reward}</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {reward?.referrals} Referrals
                  </h4>
                  <p className="text-sm text-muted-foreground">{reward?.description}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-8 pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">
                Share your unique referral code and earn rewards when friends book their first appointment!
              </p>
              <div className="flex items-center justify-center space-x-2 mb-6">
                <div className="bg-muted px-4 py-2 rounded-md font-mono text-sm">
                  YOUR-CODE-2024
                </div>
                <Button variant="outline" size="sm">
                  <Icon name="Copy" size={16} className="mr-2" />
                  Copy
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-primary/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Ready to Start Earning Rewards?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Join thousands of satisfied customers who are already enjoying exclusive benefits and earning cashback on every visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" onClick={onJoinProgram}>
              Join Loyalty Program
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoyaltyPreview;