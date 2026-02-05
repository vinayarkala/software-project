import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StaffProfileModal = ({ isOpen, onClose, staff }) => {
  if (!isOpen || !staff) return null;

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { bg: 'bg-success/10', text: 'text-success', label: 'Active', icon: 'CheckCircle' },
      inactive: { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Inactive', icon: 'XCircle' },
      on_leave: { bg: 'bg-warning/10', text: 'text-warning', label: 'On Leave', icon: 'Clock' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.inactive;
    return (
      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${config?.bg}`}>
        <Icon name={config?.icon} size={14} className={config?.text} />
        <span className={`text-sm font-medium ${config?.text}`}>
          {config?.label}
        </span>
      </div>
    );
  };

  const workingDaysDisplay = staff?.workingDays?.map(day => 
    day?.charAt(0)?.toUpperCase() + day?.slice(1)
  )?.join(', ') || 'Not specified';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-3 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">Staff Profile</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Profile Content */}
        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-muted">
                <Image
                  src={staff?.photo}
                  alt={staff?.photoAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold">{staff?.name}</h3>
                  <p className="text-muted-foreground">Employee ID: {staff?.employeeId}</p>
                </div>
                {getStatusBadge(staff?.status)}
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-warning fill-current" />
                  <span className="font-medium">{staff?.rating}</span>
                  <span className="text-muted-foreground">({staff?.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={16} className="text-primary" />
                  <span className="text-sm">{staff?.bookings} bookings this month</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-lg font-medium flex items-center">
                <Icon name="User" size={18} className="mr-2 text-primary" />
                Contact Information
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={16} className="text-muted-foreground" />
                  <span className="text-sm">{staff?.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={16} className="text-muted-foreground" />
                  <span className="text-sm">{staff?.phone}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-medium flex items-center">
                <Icon name="Briefcase" size={18} className="mr-2 text-primary" />
                Professional Details
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Scissors" size={16} className="text-muted-foreground" />
                  <span className="text-sm">{staff?.specialty}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Award" size={16} className="text-muted-foreground" />
                  <span className="text-sm">{staff?.experience} years experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="DollarSign" size={16} className="text-muted-foreground" />
                  <span className="text-sm">{staff?.commission}% commission</span>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium flex items-center">
              <Icon name="Clock" size={18} className="mr-2 text-primary" />
              Working Schedule
            </h4>
            <div className="bg-muted/30 rounded-lg p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Working Days</div>
                  <div className="text-sm">{workingDaysDisplay}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Working Hours</div>
                  <div className="text-sm">
                    {staff?.workingHours?.start} - {staff?.workingHours?.end}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium flex items-center">
              <Icon name="TrendingUp" size={18} className="mr-2 text-primary" />
              Performance Metrics
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-success/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-success">{staff?.bookings}</div>
                <div className="text-sm text-muted-foreground">Bookings This Month</div>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{staff?.rating}</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
              <div className="bg-warning/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-warning">${staff?.revenue || '2,450'}</div>
                <div className="text-sm text-muted-foreground">Revenue Generated</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium flex items-center">
              <Icon name="Activity" size={18} className="mr-2 text-primary" />
              Recent Activity
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                <Icon name="Calendar" size={16} className="text-primary" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Completed appointment with Sarah Johnson</div>
                  <div className="text-xs text-muted-foreground">2 hours ago</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                <Icon name="Star" size={16} className="text-warning" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Received 5-star review from Mike Chen</div>
                  <div className="text-xs text-muted-foreground">1 day ago</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                <Icon name="Clock" size={16} className="text-success" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Updated availability schedule</div>
                  <div className="text-xs text-muted-foreground">3 days ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="default">
            <Icon name="Edit" size={16} className="mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StaffProfileModal;