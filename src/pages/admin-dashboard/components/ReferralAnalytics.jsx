import React from 'react';
import Icon from '../../../components/AppIcon';

const ReferralAnalytics = () => {
  const referralTiers = [
    {
      tier: "Tier 1 (5%)",
      referrals: 145,
      conversions: 89,
      conversionRate: 61.4,
      rewards: 2450,
      color: "bg-primary"
    },
    {
      tier: "Tier 2 (10%)",
      referrals: 78,
      conversions: 52,
      conversionRate: 66.7,
      rewards: 1890,
      color: "bg-secondary"
    },
    {
      tier: "Tier 3 (15%)",
      referrals: 34,
      conversions: 28,
      conversionRate: 82.4,
      rewards: 1260,
      color: "bg-accent"
    }
  ];

  const totalReferrals = referralTiers?.reduce((sum, tier) => sum + tier?.referrals, 0);
  const totalConversions = referralTiers?.reduce((sum, tier) => sum + tier?.conversions, 0);
  const totalRewards = referralTiers?.reduce((sum, tier) => sum + tier?.rewards, 0);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Referral Analytics</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">Multi-tier Program</span>
        </div>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
          <div className="flex items-center space-x-3">
            <Icon name="UserPlus" size={20} className="text-primary" />
            <div>
              <p className="text-2xl font-bold text-foreground">{totalReferrals}</p>
              <p className="text-sm text-muted-foreground">Total Referrals</p>
            </div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-success/10 border border-success/20">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <div>
              <p className="text-2xl font-bold text-foreground">{totalConversions}</p>
              <p className="text-sm text-muted-foreground">Conversions</p>
            </div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
          <div className="flex items-center space-x-3">
            <Icon name="DollarSign" size={20} className="text-accent" />
            <div>
              <p className="text-2xl font-bold text-foreground">${totalRewards?.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Rewards</p>
            </div>
          </div>
        </div>
      </div>
      {/* Tier Breakdown */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Tier Performance</h4>
        {referralTiers?.map((tier, index) => (
          <div key={index} className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 ${tier?.color} rounded-full`}></div>
                <span className="font-medium text-foreground">{tier?.tier}</span>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-muted-foreground">
                  {tier?.conversions}/{tier?.referrals} converted
                </span>
                <span className="font-medium text-success">
                  {tier?.conversionRate}%
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Referrals</p>
                <p className="font-medium text-foreground">{tier?.referrals}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Conversions</p>
                <p className="font-medium text-foreground">{tier?.conversions}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Rewards Paid</p>
                <p className="font-medium text-foreground">${tier?.rewards?.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-border rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${tier?.color}`}
                  style={{ width: `${tier?.conversionRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferralAnalytics;