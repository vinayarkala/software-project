import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "payment_failure",
      title: "Payment Failed",
      message: "Payment of $125 failed for booking #1234",
      timestamp: new Date(Date.now() - 300000),
      priority: "high",
      read: false
    },
    {
      id: 2,
      type: "booking_cancellation",
      title: "Booking Cancelled",
      message: "Customer Sarah Johnson cancelled her appointment",
      timestamp: new Date(Date.now() - 900000),
      priority: "medium",
      read: false
    },
    {
      id: 3,
      type: "system_update",
      title: "System Update Available",
      message: "New features and security updates are ready to install",
      timestamp: new Date(Date.now() - 1800000),
      priority: "low",
      read: true
    },
    {
      id: 4,
      type: "staff_schedule",
      title: "Schedule Conflict",
      message: "Double booking detected for Maria Rodriguez at 2:00 PM",
      timestamp: new Date(Date.now() - 3600000),
      priority: "high",
      read: false
    },
    {
      id: 5,
      type: "customer_feedback",
      title: "New Review",
      message: "5-star review received from John Smith",
      timestamp: new Date(Date.now() - 7200000),
      priority: "low",
      read: true
    }
  ]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'payment_failure': return 'CreditCard';
      case 'booking_cancellation': return 'Calendar';
      case 'system_update': return 'Settings';
      case 'staff_schedule': return 'Clock';
      case 'customer_feedback': return 'Star';
      default: return 'Bell';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityBg = (priority) => {
    switch (priority) {
      case 'high': return 'bg-error/10 border-error/20';
      case 'medium': return 'bg-warning/10 border-warning/20';
      case 'low': return 'bg-success/10 border-success/20';
      default: return 'bg-muted/10 border-border';
    }
  };

  const markAsRead = (id) => {
    setNotifications(notifications?.map(notif => 
      notif?.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications?.map(notif => ({ ...notif, read: true })));
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark all read
          </Button>
        )}
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {notifications?.map((notification) => (
          <div
            key={notification?.id}
            className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-sm ${
              notification?.read 
                ? 'bg-muted/20 border-border opacity-75' 
                : `${getPriorityBg(notification?.priority)} hover:bg-opacity-80`
            }`}
            onClick={() => markAsRead(notification?.id)}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                notification?.priority === 'high' ? 'bg-error' :
                notification?.priority === 'medium'? 'bg-warning' : 'bg-success'
              }`}>
                <Icon name={getNotificationIcon(notification?.type)} size={16} color="white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-medium ${notification?.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {notification?.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs ${getPriorityColor(notification?.priority)}`}>
                      {notification?.priority?.toUpperCase()}
                    </span>
                    {!notification?.read && (
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                    )}
                  </div>
                </div>
                <p className={`text-sm ${notification?.read ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                  {notification?.message}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {formatTimestamp(notification?.timestamp)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {notifications?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No notifications</p>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;