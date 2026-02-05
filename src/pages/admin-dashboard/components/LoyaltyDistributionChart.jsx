import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const LoyaltyDistributionChart = () => {
  const loyaltyData = [
    { tier: "Bronze", customers: 245, percentage: 45.2 },
    { tier: "Silver", customers: 156, percentage: 28.8 },
    { tier: "Gold", customers: 89, percentage: 16.4 },
    { tier: "Platinum", customers: 52, percentage: 9.6 }
  ];

  const colors = {
    Bronze: '#CD7F32',
    Silver: '#C0C0C0',
    Gold: '#FFD700',
    Platinum: '#E5E4E2'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Customer Loyalty Distribution</h3>
        <div className="text-sm text-muted-foreground">
          Total: {loyaltyData?.reduce((sum, item) => sum + item?.customers, 0)} customers
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={loyaltyData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={40}
              paddingAngle={2}
              dataKey="customers"
            >
              {loyaltyData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors?.[entry?.tier]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
              formatter={(value, name, props) => [
                `${value} customers (${props?.payload?.percentage}%)`,
                props?.payload?.tier
              ]}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry?.color }}>
                  {value}: {loyaltyData?.find(item => item?.tier === value)?.customers} customers
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LoyaltyDistributionChart;