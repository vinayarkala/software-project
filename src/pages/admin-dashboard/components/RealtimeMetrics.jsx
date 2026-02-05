import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealtimeMetrics = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const realtimeData = [
    {
      title: "Today\'s Bookings",
      value: 28,
      target: 35,
      icon: "Calendar",
      color: "bg-primary",
      status: "active"
    },
    {
      title: "Pending Payments",
      value: 5,
      target: 0,
      icon: "CreditCard",
      color: "bg-warning",
      status: "attention"
    },
    {
      title: "Active Chats",
      value: 3,
      target: 5,
      icon: "MessageCircle",
      color: "bg-accent",
      status: "normal"
    },
    {
      title: "Staff Online",
      value: 8,
      target: 12,
      icon: "Users",
      color: "bg-success",
      status: "good"
    }
  ];

  const getProgressPercentage = (value, target) => {
    return Math.min((value / target) * 100, 100);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'attention': return 'text-warning';
      case 'good': return 'text-success';
      case 'active': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Real-time Metrics</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>{currentTime?.toLocaleTimeString()}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {realtimeData?.map((metric, index) => (
          <div key={index} className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${metric?.color} rounded-lg flex items-center justify-center`}>
                <Icon name={metric?.icon} size={18} color="white" />
              </div>
              <div className={`flex items-center space-x-1 ${getStatusColor(metric?.status)}`}>
                <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
                <span className="text-xs font-medium">Live</span>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-foreground">{metric?.value}</span>
                <span className="text-sm text-muted-foreground">/ {metric?.target}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{metric?.title}</p>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${metric?.color}`}
                style={{ width: `${getProgressPercentage(metric?.value, metric?.target)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RealtimeMetrics;