import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import CustomerTable from './components/CustomerTable';
import CustomerProfileModal from './components/CustomerProfileModal';
import CustomerAnalytics from './components/CustomerAnalytics';
import ReferralTracker from './components/ReferralTracker';
import CommunicationPanel from './components/CommunicationPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminCustomerManagement = () => {
  const [activeView, setActiveView] = useState('customers');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Mock customer data
  const customers = [
  {
    id: 'CUST001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, New York, NY 10001',
    avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    avatarAlt: 'Professional headshot of woman with brown hair in white blazer smiling at camera',
    loyaltyTier: 'gold',
    totalBookings: 24,
    lifetimeValue: '$2,450',
    lastVisit: 'Oct 20, 2024',
    joinDate: 'Jan 2023',
    preferredStaff: 'Emma Wilson',
    favoriteServices: ['Hair Cut & Style', 'Facial Treatment'],
    loyaltyPoints: 1250,
    referralCount: 3,
    bookingHistory: [
    {
      id: 'BK001',
      service: 'Hair Cut & Style',
      date: 'Oct 20, 2024',
      time: '2:00 PM',
      staff: 'Emma Wilson',
      amount: '$85',
      status: 'completed',
      canRefund: true
    },
    {
      id: 'BK002',
      service: 'Facial Treatment',
      date: 'Oct 15, 2024',
      time: '11:00 AM',
      staff: 'Lisa Chen',
      amount: '$120',
      status: 'completed',
      canRefund: false
    }],

    paymentMethods: [
    {
      id: 'PM001',
      brand: 'Visa',
      last4: '4242',
      expiry: '12/26',
      isDefault: true
    },
    {
      id: 'PM002',
      brand: 'Mastercard',
      last4: '8888',
      expiry: '08/25',
      isDefault: false
    }],

    referralStats: {
      totalReferred: 5,
      successfulReferrals: 3,
      totalEarned: '$75'
    },
    referralHistory: [
    {
      id: 'REF001',
      referredName: 'Jessica Miller',
      date: 'Oct 10, 2024',
      reward: '$25',
      tier: '10%'
    },
    {
      id: 'REF002',
      referredName: 'Amanda Davis',
      date: 'Sep 28, 2024',
      reward: '$25',
      tier: '10%'
    }],

    communicationHistory: [
    {
      id: 'COMM001',
      type: 'email',
      subject: 'Appointment Confirmation',
      preview: 'Your appointment has been confirmed for Oct 20...',
      date: 'Oct 19, 2024'
    },
    {
      id: 'COMM002',
      type: 'chat',
      subject: 'Service Inquiry',
      preview: 'Hi, I wanted to ask about your facial treatments...',
      date: 'Oct 15, 2024'
    }]

  },
  {
    id: 'CUST002',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 234-5678',
    address: '456 Oak Ave, Los Angeles, CA 90210',
    avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
    avatarAlt: 'Professional headshot of Asian man with short black hair in navy suit',
    loyaltyTier: 'platinum',
    totalBookings: 45,
    lifetimeValue: '$4,250',
    lastVisit: 'Oct 22, 2024',
    joinDate: 'Mar 2022',
    preferredStaff: 'David Rodriguez',
    favoriteServices: ['Premium Haircut', 'Beard Trim'],
    loyaltyPoints: 2150,
    referralCount: 8,
    bookingHistory: [
    {
      id: 'BK003',
      service: 'Premium Haircut',
      date: 'Oct 22, 2024',
      time: '3:30 PM',
      staff: 'David Rodriguez',
      amount: '$95',
      status: 'completed',
      canRefund: true
    }],

    paymentMethods: [
    {
      id: 'PM003',
      brand: 'American Express',
      last4: '1005',
      expiry: '03/27',
      isDefault: true
    }],

    referralStats: {
      totalReferred: 12,
      successfulReferrals: 8,
      totalEarned: '$200'
    },
    referralHistory: [
    {
      id: 'REF003',
      referredName: 'Robert Kim',
      date: 'Oct 18, 2024',
      reward: '$37.50',
      tier: '15%'
    }],

    communicationHistory: [
    {
      id: 'COMM003',
      type: 'email',
      subject: 'Loyalty Tier Upgrade',
      preview: 'Congratulations! You have been upgraded to Platinum...',
      date: 'Oct 20, 2024'
    }]

  },
  {
    id: 'CUST003',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    phone: '+1 (555) 345-6789',
    address: '789 Pine St, Chicago, IL 60601',
    avatar: "https://images.unsplash.com/photo-1654110951517-0307aed76b75",
    avatarAlt: 'Professional headshot of Hispanic woman with long dark hair in blue blouse',
    loyaltyTier: 'silver',
    totalBookings: 12,
    lifetimeValue: '$1,320',
    lastVisit: 'Oct 18, 2024',
    joinDate: 'Jun 2023',
    preferredStaff: 'Sophie Martinez',
    favoriteServices: ['Manicure', 'Pedicure'],
    loyaltyPoints: 680,
    referralCount: 2,
    bookingHistory: [
    {
      id: 'BK004',
      service: 'Manicure & Pedicure',
      date: 'Oct 18, 2024',
      time: '1:00 PM',
      staff: 'Sophie Martinez',
      amount: '$75',
      status: 'completed',
      canRefund: false
    }],

    paymentMethods: [
    {
      id: 'PM004',
      brand: 'Visa',
      last4: '5555',
      expiry: '09/26',
      isDefault: true
    }],

    referralStats: {
      totalReferred: 3,
      successfulReferrals: 2,
      totalEarned: '$25'
    },
    referralHistory: [
    {
      id: 'REF004',
      referredName: 'Maria Gonzalez',
      date: 'Sep 15, 2024',
      reward: '$12.50',
      tier: '5%'
    }],

    communicationHistory: [
    {
      id: 'COMM004',
      type: 'chat',
      subject: 'Appointment Reschedule',
      preview: 'I need to reschedule my appointment for tomorrow...',
      date: 'Oct 17, 2024'
    }]

  }];


  // Mock analytics data
  const analyticsData = {
    totalCustomers: 1247,
    activeCustomers: 892,
    avgLifetimeValue: 1850,
    retentionRate: 78,
    loyaltyDistribution: {
      bronze: 45,
      silver: 30,
      gold: 20,
      platinum: 5
    },
    topCustomers: [
    { id: 1, name: 'Michael Chen', bookings: 45, value: '$4,250', tier: 'platinum' },
    { id: 2, name: 'Sarah Johnson', bookings: 24, value: '$2,450', tier: 'gold' },
    { id: 3, name: 'David Wilson', bookings: 18, value: '$1,980', tier: 'silver' },
    { id: 4, name: 'Lisa Anderson', bookings: 15, value: '$1,650', tier: 'silver' },
    { id: 5, name: 'James Brown', bookings: 12, value: '$1,320', tier: 'bronze' }]

  };

  // Mock referral data
  const referralData = {
    totalReferrals: 254,
    conversionRate: 73,
    totalRewards: 8450,
    avgReward: 33.27,
    topReferrers: [
    {
      id: 1,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      tier: '15%',
      totalReferrals: 12,
      conversions: 8,
      totalEarned: '$200',
      successRate: 67
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      tier: '10%',
      totalReferrals: 5,
      conversions: 3,
      totalEarned: '$75',
      successRate: 60
    },
    {
      id: 3,
      name: 'Amanda Davis',
      email: 'amanda.davis@email.com',
      tier: '10%',
      totalReferrals: 8,
      conversions: 6,
      totalEarned: '$150',
      successRate: 75
    }],

    recentActivity: [
    {
      id: 1,
      referrerName: 'Sarah Johnson',
      referredName: 'Jessica Miller',
      date: 'Oct 22, 2024',
      tier: '10%',
      reward: '$25',
      status: 'converted'
    },
    {
      id: 2,
      referrerName: 'Michael Chen',
      referredName: 'Robert Kim',
      date: 'Oct 20, 2024',
      tier: '15%',
      reward: '$37.50',
      status: 'converted'
    },
    {
      id: 3,
      referrerName: 'Emily Rodriguez',
      referredName: 'Carlos Martinez',
      date: 'Oct 19, 2024',
      tier: '5%',
      reward: '$12.50',
      status: 'pending'
    }]

  };

  const viewOptions = [
  { id: 'customers', label: 'Customer Database', icon: 'Users' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'referrals', label: 'Referral Tracking', icon: 'UserPlus' },
  { id: 'communication', label: 'Communication', icon: 'MessageSquare' }];


  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setIsProfileModalOpen(true);
  };

  const handleMessageCustomer = (customer) => {
    console.log('Message customer:', customer?.name);
    // Integrate with chat system
  };

  const handleBulkAction = (action, customerIds) => {
    console.log('Bulk action:', action, 'for customers:', customerIds);
  };

  const handleRefund = (booking) => {
    console.log('Process refund for booking:', booking?.id);
  };

  const handleSendMessage = (messageData) => {
    console.log('Send message:', messageData);
  };

  const handleCreateCampaign = (campaignData) => {
    console.log('Create campaign:', campaignData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="admin"
        isAuthenticated={true}
        currentRoute="/admin-customer-management" />

      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Customer Management</h1>
                <p className="mt-2 text-muted-foreground">
                  Manage customer relationships, analytics, and communications
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex space-x-2">
                <Button variant="outline">
                  <Icon name="Download" size={16} className="mr-2" />
                  Export Data
                </Button>
                <Button>
                  <Icon name="UserPlus" size={16} className="mr-2" />
                  Add Customer
                </Button>
              </div>
            </div>
          </div>

          {/* View Navigation */}
          <div className="mb-6">
            <nav className="flex space-x-1 bg-muted/30 p-1 rounded-lg">
              {viewOptions?.map((option) =>
              <button
                key={option?.id}
                onClick={() => setActiveView(option?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeView === option?.id ?
                'bg-card text-foreground shadow-sm' :
                'text-muted-foreground hover:text-foreground'}`
                }>

                  <Icon name={option?.icon} size={16} />
                  <span>{option?.label}</span>
                </button>
              )}
            </nav>
          </div>

          {/* Content Area */}
          <div className="space-y-6">
            {activeView === 'customers' &&
            <CustomerTable
              customers={customers}
              onViewCustomer={handleViewCustomer}
              onMessageCustomer={handleMessageCustomer}
              onBulkAction={handleBulkAction} />

            }

            {activeView === 'analytics' &&
            <CustomerAnalytics analyticsData={analyticsData} />
            }

            {activeView === 'referrals' &&
            <ReferralTracker referralData={referralData} />
            }

            {activeView === 'communication' &&
            <CommunicationPanel
              onSendMessage={handleSendMessage}
              onCreateCampaign={handleCreateCampaign} />

            }
          </div>
        </div>
      </div>
      {/* Customer Profile Modal */}
      <CustomerProfileModal
        customer={selectedCustomer}
        isOpen={isProfileModalOpen}
        onClose={() => {
          setIsProfileModalOpen(false);
          setSelectedCustomer(null);
        }}
        onMessage={handleMessageCustomer}
        onRefund={handleRefund} />

      {/* Floating Components */}
      <FloatingChat />
      <AdminQuickActions userRole="admin" isVisible={true} />
    </div>);

};

export default AdminCustomerManagement;