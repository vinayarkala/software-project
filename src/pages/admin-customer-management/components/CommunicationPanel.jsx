import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CommunicationPanel = ({ onSendMessage, onCreateCampaign }) => {
  const [activeTab, setActiveTab] = useState('compose');
  const [messageType, setMessageType] = useState('individual');
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [messageContent, setMessageContent] = useState('');
  const [campaignData, setCampaignData] = useState({
    name: '',
    subject: '',
    content: '',
    targetSegment: 'all',
    scheduledDate: ''
  });

  const messageTypeOptions = [
    { value: 'individual', label: 'Individual Message' },
    { value: 'bulk', label: 'Bulk Message' },
    { value: 'campaign', label: 'Marketing Campaign' }
  ];

  const segmentOptions = [
    { value: 'all', label: 'All Customers' },
    { value: 'bronze', label: 'Bronze Tier' },
    { value: 'silver', label: 'Silver Tier' },
    { value: 'gold', label: 'Gold Tier' },
    { value: 'platinum', label: 'Platinum Tier' },
    { value: 'inactive', label: 'Inactive Customers' },
    { value: 'high-value', label: 'High-Value Customers' }
  ];

  const templates = [
    {
      id: 1,
      name: 'Welcome Message',
      subject: 'Welcome to SalonCare Pro!',
      content: `Dear {{customerName}},\n\nWelcome to SalonCare Pro! We're excited to have you as part of our community.\n\nAs a new member, you'll enjoy:\n• Priority booking\n• Exclusive offers\n• Loyalty rewards\n\nBook your first appointment today and receive 10% off!\n\nBest regards,\nSalonCare Pro Team`
    },
    {
      id: 2,
      name: 'Appointment Reminder',
      subject: 'Appointment Reminder - {{date}}',
      content: `Hi {{customerName}},\n\nThis is a friendly reminder about your upcoming appointment:\n\nService: {{serviceName}}\nDate: {{date}}\nTime: {{time}}\nStaff: {{staffName}}\n\nIf you need to reschedule, please contact us at least 24 hours in advance.\n\nSee you soon!\nSalonCare Pro Team`
    },
    {
      id: 3,
      name: 'Loyalty Tier Upgrade',
      subject: 'Congratulations! You\'ve been upgraded to {{tier}} tier',
      content: `Congratulations {{customerName}}!\n\nWe're thrilled to inform you that you've been upgraded to {{tier}} tier in our loyalty program.\n\nYour new benefits include:\n• {{benefits}}\n• Priority booking\n• Exclusive discounts\n\nThank you for your continued loyalty!\n\nBest regards,\nSalonCare Pro Team`
    }
  ];

  const recentMessages = [
    {
      id: 1,
      recipient: 'Sarah Johnson',
      subject: 'Appointment Confirmation',
      status: 'delivered',
      timestamp: '2 hours ago',
      type: 'individual'
    },
    {
      id: 2,
      recipient: 'Gold Tier Customers',
      subject: 'Exclusive Weekend Offer',
      status: 'sent',
      timestamp: '1 day ago',
      type: 'campaign'
    },
    {
      id: 3,
      recipient: 'Michael Chen',
      subject: 'Thank you for your visit',
      status: 'opened',
      timestamp: '2 days ago',
      type: 'individual'
    }
  ];

  const handleSendMessage = () => {
    if (messageType === 'individual' && messageContent.trim()) {
      onSendMessage({
        type: 'individual',
        content: messageContent,
        recipients: selectedCustomers
      });
      setMessageContent('');
    }
  };

  const handleCreateCampaign = () => {
    if (campaignData.name && campaignData.subject && campaignData.content) {
      onCreateCampaign(campaignData);
      setCampaignData({
        name: '',
        subject: '',
        content: '',
        targetSegment: 'all',
        scheduledDate: ''
      });
    }
  };

  const useTemplate = (template) => {
    if (messageType === 'campaign') {
      setCampaignData({
        ...campaignData,
        subject: template.subject,
        content: template.content
      });
    } else {
      setMessageContent(template.content);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      delivered: 'text-success',
      sent: 'text-primary',
      opened: 'text-warning',
      failed: 'text-error'
    };
    return colors[status] || 'text-muted-foreground';
  };

  const getStatusIcon = (status) => {
    const icons = {
      delivered: 'CheckCircle',
      sent: 'Send',
      opened: 'Eye',
      failed: 'AlertCircle'
    };
    return icons[status] || 'Clock';
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Customer Communication</h2>
            <p className="text-muted-foreground">Send messages and manage campaigns</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="FileText" size={16} className="mr-2" />
              Templates
            </Button>
            <Button variant="outline" size="sm">
              <Icon name="BarChart3" size={16} className="mr-2" />
              Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 px-6">
          {[
            { id: 'compose', label: 'Compose', icon: 'Edit' },
            { id: 'templates', label: 'Templates', icon: 'FileText' },
            { id: 'history', label: 'History', icon: 'Clock' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'compose' && (
          <div className="space-y-6">
            {/* Message Type Selection */}
            <div>
              <Select
                label="Message Type"
                options={messageTypeOptions}
                value={messageType}
                onChange={setMessageType}
              />
            </div>

            {messageType === 'campaign' ? (
              /* Campaign Form */
              <div className="space-y-4">
                <Input
                  label="Campaign Name"
                  placeholder="Enter campaign name"
                  value={campaignData.name}
                  onChange={(e) => setCampaignData({...campaignData, name: e.target.value})}
                />
                
                <Input
                  label="Subject Line"
                  placeholder="Enter email subject"
                  value={campaignData.subject}
                  onChange={(e) => setCampaignData({...campaignData, subject: e.target.value})}
                />
                
                <Select
                  label="Target Segment"
                  options={segmentOptions}
                  value={campaignData.targetSegment}
                  onChange={(value) => setCampaignData({...campaignData, targetSegment: value})}
                />
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message Content
                  </label>
                  <textarea
                    className="w-full h-32 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                    placeholder="Enter your message content..."
                    value={campaignData.content}
                    onChange={(e) => setCampaignData({...campaignData, content: e.target.value})}
                  />
                </div>
                
                <Input
                  label="Schedule Date (Optional)"
                  type="datetime-local"
                  value={campaignData.scheduledDate}
                  onChange={(e) => setCampaignData({...campaignData, scheduledDate: e.target.value})}
                />
                
                <div className="flex space-x-2">
                  <Button onClick={handleCreateCampaign} className="flex-1">
                    <Icon name="Send" size={16} className="mr-2" />
                    {campaignData.scheduledDate ? 'Schedule Campaign' : 'Send Campaign'}
                  </Button>
                  <Button variant="outline">
                    <Icon name="Eye" size={16} className="mr-2" />
                    Preview
                  </Button>
                </div>
              </div>
            ) : (
              /* Individual/Bulk Message Form */
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message Content
                  </label>
                  <textarea
                    className="w-full h-32 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                    placeholder="Type your message here..."
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button onClick={handleSendMessage} disabled={!messageContent.trim()}>
                    <Icon name="Send" size={16} className="mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline">
                    <Icon name="Paperclip" size={16} className="mr-2" />
                    Attach File
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">Message Templates</h3>
              <Button variant="outline" size="sm">
                <Icon name="Plus" size={16} className="mr-2" />
                Create Template
              </Button>
            </div>
            
            <div className="grid gap-4">
              {templates.map((template) => (
                <div key={template.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{template.name}</h4>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => useTemplate(template)}
                      >
                        <Icon name="Copy" size={16} className="mr-1" />
                        Use
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Icon name="Edit" size={16} />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{template.subject}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {template.content.substring(0, 100)}...
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">Message History</h3>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Icon name="Filter" size={16} className="mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Icon name="Download" size={16} className="mr-2" />
                  Export
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {recentMessages.map((message) => (
                <div key={message.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/20">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      message.type === 'campaign' ? 'bg-primary/10' : 'bg-success/10'
                    }`}>
                      <Icon 
                        name={getStatusIcon(message.status)} 
                        size={20} 
                        className={getStatusColor(message.status)} 
                      />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{message.subject}</div>
                      <div className="text-sm text-muted-foreground">
                        To: {message.recipient} • {message.timestamp}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium capitalize ${getStatusColor(message.status)}`}>
                      {message.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Icon name="MoreHorizontal" size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationPanel;