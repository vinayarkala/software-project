import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ServiceAnalytics = ({ services }) => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('bookings');

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const metricOptions = [
    { value: 'bookings', label: 'Booking Frequency' },
    { value: 'revenue', label: 'Revenue Contribution' },
    { value: 'satisfaction', label: 'Customer Satisfaction' },
    { value: 'duration', label: 'Average Duration' }
  ];

  // Mock analytics data
  const bookingFrequencyData = [
    { name: 'Facial Treatment', bookings: 145, revenue: 7250, satisfaction: 4.8, avgDuration: 60 },
    { name: 'Hair Styling', bookings: 132, revenue: 6600, satisfaction: 4.6, avgDuration: 90 },
    { name: 'Manicure', bookings: 98, revenue: 2940, satisfaction: 4.7, avgDuration: 45 },
    { name: 'Massage Therapy', bookings: 87, revenue: 6960, satisfaction: 4.9, avgDuration: 75 },
    { name: 'Eyebrow Shaping', bookings: 76, revenue: 2280, satisfaction: 4.5, avgDuration: 30 },
    { name: 'Hair Coloring', bookings: 54, revenue: 5400, satisfaction: 4.4, avgDuration: 120 }
  ];

  const categoryDistribution = [
    { name: 'Hair Services', value: 45, color: '#8B5CF6' },
    { name: 'Facial Treatments', value: 30, color: '#06B6D4' },
    { name: 'Nail Services', value: 15, color: '#10B981' },
    { name: 'Body Treatments', value: 10, color: '#F59E0B' }
  ];

  const trendData = [
    { month: 'Jan', bookings: 120, revenue: 6000 },
    { month: 'Feb', bookings: 135, revenue: 6750 },
    { month: 'Mar', bookings: 148, revenue: 7400 },
    { month: 'Apr', bookings: 162, revenue: 8100 },
    { month: 'May', bookings: 178, revenue: 8900 },
    { month: 'Jun', bookings: 195, revenue: 9750 }
  ];

  const topPerformingServices = bookingFrequencyData?.sort((a, b) => b?.[selectedMetric] - a?.[selectedMetric])?.slice(0, 5);

  const getMetricValue = (service, metric) => {
    switch (metric) {
      case 'bookings': return service?.bookings;
      case 'revenue': return `$${service?.revenue}`;
      case 'satisfaction': return `${service?.satisfaction}/5`;
      case 'duration': return `${service?.avgDuration}min`;
      default: return service?.bookings;
    }
  };

  const getMetricColor = (metric) => {
    switch (metric) {
      case 'bookings': return '#8B5CF6';
      case 'revenue': return '#10B981';
      case 'satisfaction': return '#F59E0B';
      case 'duration': return '#06B6D4';
      default: return '#8B5CF6';
    }
  };

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Service Analytics</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Track performance metrics and trends for your services
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select
              options={metricOptions}
              value={selectedMetric}
              onChange={setSelectedMetric}
              className="w-48"
            />
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              className="w-36"
            />
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <p className="text-2xl font-semibold">592</p>
                <p className="text-xs text-success">+12% from last month</p>
              </div>
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-semibold">$31,430</p>
                <p className="text-xs text-success">+8% from last month</p>
              </div>
              <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
                <Icon name="DollarSign" size={20} className="text-success" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Satisfaction</p>
                <p className="text-2xl font-semibold">4.7</p>
                <p className="text-xs text-success">+0.2 from last month</p>
              </div>
              <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
                <Icon name="Star" size={20} className="text-warning" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Services</p>
                <p className="text-2xl font-semibold">{services?.filter(s => s?.status === 'active')?.length}</p>
                <p className="text-xs text-muted-foreground">of {services?.length} total</p>
              </div>
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Icon name="Scissors" size={20} className="text-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Performance Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium">Service Performance</h4>
            <Button variant="ghost" size="sm" iconName="Download">
              Export
            </Button>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPerformingServices}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey={selectedMetric} 
                  fill={getMetricColor(selectedMetric)}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium">Service Categories</h4>
            <Button variant="ghost" size="sm" iconName="PieChart">
              View Details
            </Button>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryDistribution?.map((category, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: category?.color }}
                />
                <span className="text-sm">{category?.name}</span>
                <span className="text-sm text-muted-foreground">({category?.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Trend Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Booking Trends</h4>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="TrendingUp">
              Forecast
            </Button>
            <Button variant="ghost" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="bookings" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Top Performing Services List */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="font-medium mb-4">Top Performing Services</h4>
        
        <div className="space-y-3">
          {topPerformingServices?.map((service, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">#{index + 1}</span>
                </div>
                <div>
                  <div className="font-medium text-sm">{service?.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {service?.bookings} bookings • ${service?.revenue} revenue
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-medium text-sm">
                  {getMetricValue(service, selectedMetric)}
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={12}
                      className={i < Math.floor(service?.satisfaction) ? 'text-warning' : 'text-muted-foreground'}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceAnalytics;