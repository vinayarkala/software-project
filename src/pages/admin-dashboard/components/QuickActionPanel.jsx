import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActionPanel = () => {
  const quickActions = [
    {
      title: "Staff Management",
      description: "Manage staff schedules and profiles",
      icon: "Users",
      color: "bg-primary",
      route: "/admin-staff-management",
      count: 12
    },
    {
      title: "Service Management",
      description: "Configure services and pricing",
      icon: "Settings",
      color: "bg-secondary",
      route: "/admin-service-management",
      count: 24
    },
    {
      title: "Customer Management",
      description: "View and manage customer accounts",
      icon: "UserCheck",
      color: "bg-accent",
      route: "/admin-customer-management",
      count: 542
    }
  ];

  const handleNavigation = (route) => {
    window.location.href = route;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="space-y-4">
        {quickActions?.map((action, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors duration-200 cursor-pointer"
            onClick={() => handleNavigation(action?.route)}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 ${action?.color} rounded-lg flex items-center justify-center`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{action?.title}</h4>
                <p className="text-sm text-muted-foreground">{action?.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium">
                {action?.count}
              </span>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActionPanel;