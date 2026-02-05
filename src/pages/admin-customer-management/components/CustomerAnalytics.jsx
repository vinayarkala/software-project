import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const CustomerAnalytics = ({ analyticsData }) => {
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1'];

  const loyaltyDistribution = [
    { name: 'Bronze', value: analyticsData?.loyaltyDistribution?.bronze, color: '#cd7f32' },
    { name: 'Silver', value: analyticsData?.loyaltyDistribution?.silver, color: '#c0c0c0' },
    { name: 'Gold', value: analyticsData?.loyaltyDistribution?.gold, color: '#ffd700' },
    { name: 'Platinum', value: analyticsData?.loyaltyDistribution?.platinum, color: '#e5e4e2' }
  ];

  const customerGrowth = [
    { month: 'Jan', customers: 120 },
    { month: 'Feb', customers: 145 },
    { month: 'Mar', customers: 168 },
    { month: 'Apr', customers: 192 },
    { month: 'May', customers: 215 },
    { month: 'Jun', customers: 238 }
  ];

  const retentionData = [
    { period: '1 Month', rate: 85 },
    { period: '3 Months', rate: 72 },
    { period: '6 Months', rate: 58 },
    { period: '1 Year', rate: 45 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Key Metrics */}
      <div className="lg:col-span-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold text-foreground">{analyticsData?.totalCustomers}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={24} className="text-primary" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <Icon name="TrendingUp" size={16} className="text-success mr-1" />
              <span className="text-success">+12%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Customers</p>
                <p className="text-2xl font-bold text-foreground">{analyticsData?.activeCustomers}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="UserCheck" size={24} className="text-success" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <Icon name="TrendingUp" size={16} className="text-success mr-1" />
              <span className="text-success">+8%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Lifetime Value</p>
                <p className="text-2xl font-bold text-foreground">${analyticsData?.avgLifetimeValue}</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <Icon name="DollarSign" size={24} className="text-warning" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <Icon name="TrendingUp" size={16} className="text-success mr-1" />
              <span className="text-success">+15%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Retention Rate</p>
                <p className="text-2xl font-bold text-foreground">{analyticsData?.retentionRate}%</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Repeat" size={24} className="text-accent" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <Icon name="TrendingDown" size={16} className="text-error mr-1" />
              <span className="text-error">-2%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </div>
        </div>
      </div>
      {/* Customer Growth Chart */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Customer Growth</h3>
          <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={customerGrowth}>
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
                dataKey="customers" 
                stroke="#2563eb" 
                strokeWidth={2}
                dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Loyalty Tier Distribution */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Loyalty Tier Distribution</h3>
          <Icon name="Award" size={20} className="text-muted-foreground" />
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={loyaltyDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {loyaltyDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Customer Retention */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Customer Retention</h3>
          <Icon name="Repeat" size={20} className="text-muted-foreground" />
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="period" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="rate" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Top Customers */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Top Customers by Value</h3>
          <Icon name="Crown" size={20} className="text-muted-foreground" />
        </div>
        <div className="space-y-4">
          {analyticsData?.topCustomers?.map((customer, index) => (
            <div key={customer?.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">#{index + 1}</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">{customer?.name}</div>
                  <div className="text-sm text-muted-foreground">{customer?.bookings} bookings</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-foreground">{customer?.value}</div>
                <div className={`text-xs px-2 py-1 rounded-full ${
                  customer?.tier === 'platinum' ? 'bg-purple-100 text-purple-800' :
                  customer?.tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                  customer?.tier === 'silver'? 'bg-gray-100 text-gray-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {customer?.tier}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerAnalytics;