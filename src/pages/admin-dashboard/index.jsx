import React from 'react';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import MetricsCard from './components/MetricsCard';
import RevenueChart from './components/RevenueChart';
import ServicePerformanceChart from './components/ServicePerformanceChart';
import LoyaltyDistributionChart from './components/LoyaltyDistributionChart';
import QuickActionPanel from './components/QuickActionPanel';
import RealtimeMetrics from './components/RealtimeMetrics';
import ReferralAnalytics from './components/ReferralAnalytics';
import NotificationCenter from './components/NotificationCenter';

const AdminDashboard = () => {
  const currentDate = new Date()?.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const metricsData = [
    {
      title: "Total Revenue",
      value: "$35,847",
      change: "+12.5%",
      changeType: "positive",
      icon: "DollarSign",
      color: "bg-success"
    },
    {
      title: "Total Bookings",
      value: "242",
      change: "+8.2%",
      changeType: "positive",
      icon: "Calendar",
      color: "bg-primary"
    },
    {
      title: "New Customers",
      value: "89",
      change: "+15.3%",
      changeType: "positive",
      icon: "UserPlus",
      color: "bg-accent"
    },
    {
      title: "Loyalty Members",
      value: "542",
      change: "+6.7%",
      changeType: "positive",
      icon: "Award",
      color: "bg-secondary"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="admin" isAuthenticated={true} currentRoute="/admin-dashboard" />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Here's what's happening at SalonCare Pro today.</p>
              </div>
              <div className="mt-4 sm:mt-0 text-sm text-muted-foreground">
                {currentDate}
              </div>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Real-time Metrics */}
          <div className="mb-8">
            <RealtimeMetrics />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <RevenueChart />
            <ServicePerformanceChart />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <LoyaltyDistributionChart />
            <ReferralAnalytics />
          </div>

          {/* Management Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <QuickActionPanel />
            <NotificationCenter />
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground">
              <p>© {new Date()?.getFullYear()} SalonCare Pro. All rights reserved.</p>
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>System Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FloatingChat />
      <AdminQuickActions userRole="admin" isVisible={true} />
    </div>
  );
};

export default AdminDashboard;