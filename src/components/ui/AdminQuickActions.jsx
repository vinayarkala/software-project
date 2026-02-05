import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AdminQuickActions = ({ userRole = 'admin', isVisible = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, type: 'appointment', message: 'New appointment booked', urgent: true },
    { id: 2, type: 'staff', message: 'Staff schedule updated', urgent: false },
    { id: 3, type: 'customer', message: 'Customer feedback received', urgent: false }
  ]);

  if (userRole !== 'admin' || !isVisible) {
    return null;
  }

  const quickActions = [
    {
      label: 'Add Appointment',
      icon: 'Calendar',
      action: () => console.log('Add appointment'),
      color: 'bg-primary'
    },
    {
      label: 'Staff Schedule',
      icon: 'Clock',
      action: () => console.log('Staff schedule'),
      color: 'bg-secondary'
    },
    {
      label: 'Customer Messages',
      icon: 'MessageSquare',
      action: () => console.log('Customer messages'),
      color: 'bg-accent',
      badge: notifications?.filter(n => n?.type === 'customer')?.length
    },
    {
      label: 'Quick Reports',
      icon: 'BarChart3',
      action: () => console.log('Quick reports'),
      color: 'bg-success'
    }
  ];

  const urgentNotifications = notifications?.filter(n => n?.urgent);

  return (
    <div className="fixed top-20 right-6 z-40">
      {/* Quick Actions Panel */}
      {isOpen && (
        <div className="mb-4 w-72 bg-card border border-border rounded-lg shadow-elevation-3 animate-slide-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={18} className="text-primary" />
              <h3 className="font-medium text-sm">Quick Actions</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-muted rounded transition-colors duration-150"
            >
              <Icon name="X" size={16} />
            </button>
          </div>

          {/* Urgent Notifications */}
          {urgentNotifications?.length > 0 && (
            <div className="p-4 border-b border-border bg-warning/10">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertTriangle" size={16} className="text-warning" />
                <span className="text-sm font-medium text-warning-foreground">Urgent</span>
              </div>
              {urgentNotifications?.map((notification) => (
                <div key={notification?.id} className="text-sm text-muted-foreground mb-1">
                  {notification?.message}
                </div>
              ))}
            </div>
          )}

          {/* Quick Action Buttons */}
          <div className="p-4 space-y-3">
            {quickActions?.map((action, index) => (
              <button
                key={index}
                onClick={action?.action}
                className="flex items-center justify-between w-full p-3 rounded-md hover:bg-muted transition-colors duration-200 group"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${action?.color} rounded-md flex items-center justify-center`}>
                    <Icon name={action?.icon} size={16} color="white" />
                  </div>
                  <span className="text-sm font-medium">{action?.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {action?.badge && (
                    <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
                      {action?.badge}
                    </span>
                  )}
                  <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-foreground transition-colors duration-150" />
                </div>
              </button>
            ))}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border bg-muted/30">
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="Settings" size={14} className="mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="HelpCircle" size={14} className="mr-2" />
                Help
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-200 flex items-center justify-center relative"
      >
        <Icon name={isOpen ? "X" : "Zap"} size={20} color="white" />
        
        {/* Notification Badge */}
        {urgentNotifications?.length > 0 && !isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
            {urgentNotifications?.length}
          </span>
        )}
      </button>
    </div>
  );
};

export default AdminQuickActions;