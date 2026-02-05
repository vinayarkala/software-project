import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ReferralTracker = ({ referralData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedTier, setSelectedTier] = useState('all');

  const periodOptions = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const tierOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: '5', label: '5% Tier' },
    { value: '10', label: '10% Tier' },
    { value: '15', label: '15% Tier' }
  ];

  const referralTrends = [
    { month: 'Jan', referrals: 45, conversions: 32 },
    { month: 'Feb', referrals: 52, conversions: 38 },
    { month: 'Mar', referrals: 48, conversions: 35 },
    { month: 'Apr', referrals: 61, conversions: 44 },
    { month: 'May', referrals: 58, conversions: 42 },
    { month: 'Jun', referrals: 67, conversions: 49 }
  ];

  const tierPerformance = [
    { tier: '5%', referrals: 120, conversions: 85, revenue: '$4,250' },
    { tier: '10%', referrals: 89, conversions: 67, revenue: '$6,780' },
    { tier: '15%', referrals: 45, conversions: 38, revenue: '$5,130' }
  ];

  const getTierColor = (tier) => {
    const colors = {
      '5': '#10b981',
      '10': '#f59e0b',
      '15': '#8b5cf6'
    };
    return colors?.[tier] || '#6b7280';
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Referral Analytics</h2>
          <p className="text-muted-foreground">Track multi-tier referral performance and rewards</p>
        </div>
        <div className="flex gap-2">
          <Select
            options={periodOptions}
            value={selectedPeriod}
            onChange={setSelectedPeriod}
            className="w-32"
          />
          <Select
            options={tierOptions}
            value={selectedTier}
            onChange={setSelectedTier}
            className="w-32"
          />
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Referrals</p>
              <p className="text-2xl font-bold text-foreground">{referralData?.totalReferrals}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={24} className="text-primary" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <Icon name="TrendingUp" size={16} className="text-success mr-1" />
            <span className="text-success">+18%</span>
            <span className="text-muted-foreground ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
              <p className="text-2xl font-bold text-foreground">{referralData?.conversionRate}%</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Target" size={24} className="text-success" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <Icon name="TrendingUp" size={16} className="text-success mr-1" />
            <span className="text-success">+5%</span>
            <span className="text-muted-foreground ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Rewards</p>
              <p className="text-2xl font-bold text-foreground">${referralData?.totalRewards}</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Gift" size={24} className="text-warning" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <Icon name="TrendingUp" size={16} className="text-success mr-1" />
            <span className="text-success">+22%</span>
            <span className="text-muted-foreground ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Reward</p>
              <p className="text-2xl font-bold text-foreground">${referralData?.avgReward}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={24} className="text-accent" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <Icon name="TrendingUp" size={16} className="text-success mr-1" />
            <span className="text-success">+8%</span>
            <span className="text-muted-foreground ml-1">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referral Trends */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Referral Trends</h3>
            <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={referralTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="referrals" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  name="Referrals"
                />
                <Line 
                  type="monotone" 
                  dataKey="conversions" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Conversions"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tier Performance */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Tier Performance</h3>
            <Icon name="BarChart3" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tierPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="tier" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="conversions" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Top Referrers */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Top Referrers</h3>
          <Button variant="outline" size="sm">
            <Icon name="Download" size={16} className="mr-2" />
            Export
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Tier</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Referrals</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Conversions</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Total Earned</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Success Rate</th>
              </tr>
            </thead>
            <tbody>
              {referralData?.topReferrers?.map((referrer) => (
                <tr key={referrer?.id} className="border-b border-border hover:bg-muted/20">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {referrer?.name?.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{referrer?.name}</div>
                        <div className="text-sm text-muted-foreground">{referrer?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: getTierColor(referrer?.tier?.replace('%', '')) }}
                    >
                      {referrer?.tier}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-foreground">{referrer?.totalReferrals}</td>
                  <td className="py-3 px-4 font-medium text-foreground">{referrer?.conversions}</td>
                  <td className="py-3 px-4 font-medium text-foreground">{referrer?.totalEarned}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div 
                          className="bg-success h-2 rounded-full" 
                          style={{ width: `${referrer?.successRate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-foreground">{referrer?.successRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Referral Network Visualization */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Recent Referral Activity</h3>
          <Icon name="Network" size={20} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-4">
          {referralData?.recentActivity?.map((activity) => (
            <div key={activity?.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="UserPlus" size={20} className="text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {activity?.referrerName} referred {activity?.referredName}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activity?.date} • {activity?.tier} tier • {activity?.status}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-success">+{activity?.reward}</div>
                <div className="text-xs text-muted-foreground">
                  {activity?.status === 'converted' ? 'Earned' : 'Pending'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReferralTracker;