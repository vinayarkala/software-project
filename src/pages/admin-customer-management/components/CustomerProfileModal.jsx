import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CustomerProfileModal = ({ customer, isOpen, onClose, onMessage, onRefund }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !customer) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'bookings', label: 'Bookings', icon: 'Calendar' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'referrals', label: 'Referrals', icon: 'Users' },
    { id: 'communications', label: 'Messages', icon: 'MessageSquare' }
  ];

  const getLoyaltyBadgeColor = (tier) => {
    const colors = {
      bronze: 'bg-amber-100 text-amber-800',
      silver: 'bg-gray-100 text-gray-800',
      gold: 'bg-yellow-100 text-yellow-800',
      platinum: 'bg-purple-100 text-purple-800'
    };
    return colors?.[tier] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-success/10 text-success',
      confirmed: 'bg-primary/10 text-primary',
      cancelled: 'bg-error/10 text-error',
      pending: 'bg-warning/10 text-warning'
    };
    return colors?.[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-3 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <Image
              src={customer?.avatar}
              alt={customer?.avatarAlt}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-xl font-semibold text-foreground">{customer?.name}</h2>
              <p className="text-muted-foreground">{customer?.email}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getLoyaltyBadgeColor(customer?.loyaltyTier)}`}>
                  {customer?.loyaltyTier}
                </span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">Customer since {customer?.joinDate}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={() => onMessage(customer)}
            >
              <Icon name="MessageSquare" size={16} className="mr-2" />
              Message
            </Button>
            <Button
              variant="ghost"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="flex space-x-8 px-6">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone:</span>
                      <span className="text-foreground">{customer?.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="text-foreground">{customer?.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Address:</span>
                      <span className="text-foreground">{customer?.address}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Preferences</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Preferred Staff:</span>
                      <span className="text-foreground">{customer?.preferredStaff}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Favorite Services:</span>
                      <span className="text-foreground">{customer?.favoriteServices?.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-3">Statistics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{customer?.totalBookings}</div>
                      <div className="text-sm text-muted-foreground">Total Bookings</div>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{customer?.lifetimeValue}</div>
                      <div className="text-sm text-muted-foreground">Lifetime Value</div>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{customer?.referralCount}</div>
                      <div className="text-sm text-muted-foreground">Referrals Made</div>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{customer?.loyaltyPoints}</div>
                      <div className="text-sm text-muted-foreground">Loyalty Points</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Booking History</h3>
              <div className="space-y-3">
                {customer?.bookingHistory?.map((booking) => (
                  <div key={booking?.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="font-medium text-foreground">{booking?.service}</div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking?.status)}`}>
                          {booking?.status}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {booking?.date} • {booking?.time} • {booking?.staff}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-foreground">{booking?.amount}</div>
                      {booking?.status === 'completed' && booking?.canRefund && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRefund(booking)}
                          className="text-xs mt-1"
                        >
                          Refund
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Payment Methods</h3>
              <div className="space-y-3">
                {customer?.paymentMethods?.map((method) => (
                  <div key={method?.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Icon name="CreditCard" size={20} className="text-muted-foreground" />
                      <div>
                        <div className="font-medium text-foreground">**** **** **** {method?.last4}</div>
                        <div className="text-sm text-muted-foreground">{method?.brand} • Expires {method?.expiry}</div>
                      </div>
                    </div>
                    {method?.isDefault && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Default</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'referrals' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Referral Activity</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{customer?.referralStats?.totalReferred}</div>
                  <div className="text-sm text-muted-foreground">Total Referred</div>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{customer?.referralStats?.successfulReferrals}</div>
                  <div className="text-sm text-muted-foreground">Successful</div>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{customer?.referralStats?.totalEarned}</div>
                  <div className="text-sm text-muted-foreground">Total Earned</div>
                </div>
              </div>
              
              <div className="space-y-3">
                {customer?.referralHistory?.map((referral) => (
                  <div key={referral?.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">{referral?.referredName}</div>
                      <div className="text-sm text-muted-foreground">Referred on {referral?.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-success">+{referral?.reward}</div>
                      <div className="text-xs text-muted-foreground">{referral?.tier} tier</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'communications' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Communication History</h3>
              <div className="space-y-3">
                {customer?.communicationHistory?.map((comm) => (
                  <div key={comm?.id} className="p-4 bg-muted/20 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Icon name={comm?.type === 'email' ? 'Mail' : 'MessageSquare'} size={16} className="text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{comm?.subject}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{comm?.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comm?.preview}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerProfileModal;