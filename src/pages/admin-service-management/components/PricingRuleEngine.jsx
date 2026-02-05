import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PricingRuleEngine = ({ rules, onSaveRule, onDeleteRule, onToggleRule }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newRule, setNewRule] = useState({
    name: '',
    description: '',
    condition: '',
    discountType: 'percentage',
    discountValue: '',
    priority: 1,
    isActive: true,
    validFrom: '',
    validTo: '',
    applicableServices: [],
    loyaltyTiers: []
  });

  const conditionTemplates = [
    {
      value: 'loyalty_tier',
      label: 'Loyalty Tier Based',
      template: 'Customer loyalty tier is {tier}',
      options: ['bronze', 'silver', 'gold', 'platinum']
    },
    {
      value: 'booking_volume',
      label: 'Booking Volume',
      template: 'Customer has booked {count} services in last {period}',
      options: ['month', 'quarter', 'year']
    },
    {
      value: 'seasonal',
      label: 'Seasonal Promotion',
      template: 'Current date is between {start_date} and {end_date}',
      options: []
    },
    {
      value: 'first_time',
      label: 'First Time Customer',
      template: 'Customer is booking for the first time',
      options: []
    },
    {
      value: 'service_combo',
      label: 'Service Combination',
      template: 'Customer books {service1} and {service2} together',
      options: []
    }
  ];

  const discountTypes = [
    { value: 'percentage', label: 'Percentage (%)' },
    { value: 'fixed', label: 'Fixed Amount ($)' },
    { value: 'buy_x_get_y', label: 'Buy X Get Y Free' }
  ];

  const loyaltyTierOptions = [
    { value: 'bronze', label: 'Bronze' },
    { value: 'silver', label: 'Silver' },
    { value: 'gold', label: 'Gold' },
    { value: 'platinum', label: 'Platinum' }
  ];

  const handleCreateRule = () => {
    setIsCreating(true);
    setNewRule({
      name: '',
      description: '',
      condition: '',
      discountType: 'percentage',
      discountValue: '',
      priority: 1,
      isActive: true,
      validFrom: '',
      validTo: '',
      applicableServices: [],
      loyaltyTiers: []
    });
  };

  const handleSaveNewRule = () => {
    if (newRule?.name && newRule?.condition && newRule?.discountValue) {
      onSaveRule({
        ...newRule,
        id: Date.now(),
        createdAt: new Date()?.toISOString()
      });
      setIsCreating(false);
    }
  };

  const handleCancelCreate = () => {
    setIsCreating(false);
  };

  const getRuleStatusColor = (rule) => {
    if (!rule?.isActive) return 'bg-muted text-muted-foreground';
    
    const now = new Date();
    const validFrom = rule?.validFrom ? new Date(rule.validFrom) : null;
    const validTo = rule?.validTo ? new Date(rule.validTo) : null;
    
    if (validFrom && now < validFrom) return 'bg-warning text-warning-foreground';
    if (validTo && now > validTo) return 'bg-destructive text-destructive-foreground';
    
    return 'bg-success text-success-foreground';
  };

  const getRuleStatusText = (rule) => {
    if (!rule?.isActive) return 'Inactive';
    
    const now = new Date();
    const validFrom = rule?.validFrom ? new Date(rule.validFrom) : null;
    const validTo = rule?.validTo ? new Date(rule.validTo) : null;
    
    if (validFrom && now < validFrom) return 'Scheduled';
    if (validTo && now > validTo) return 'Expired';
    
    return 'Active';
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Dynamic Pricing Rules</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Create automated discount rules based on customer behavior and conditions
            </p>
          </div>
          <Button
            onClick={handleCreateRule}
            iconName="Plus"
            iconPosition="left"
          >
            Add Rule
          </Button>
        </div>
      </div>
      {/* Create New Rule Form */}
      {isCreating && (
        <div className="p-6 border-b border-border bg-muted/20">
          <h4 className="font-medium mb-4">Create New Pricing Rule</h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input
                label="Rule Name"
                value={newRule?.name}
                onChange={(e) => setNewRule(prev => ({ ...prev, name: e?.target?.value }))}
                placeholder="e.g., Gold Member Discount"
                required
              />

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newRule?.description}
                  onChange={(e) => setNewRule(prev => ({ ...prev, description: e?.target?.value }))}
                  placeholder="Describe when this rule applies..."
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Condition Template</label>
                <select
                  value={newRule?.condition}
                  onChange={(e) => setNewRule(prev => ({ ...prev, condition: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a condition template</option>
                  {conditionTemplates?.map(template => (
                    <option key={template?.value} value={template?.template}>
                      {template?.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Discount Type"
                  options={discountTypes}
                  value={newRule?.discountType}
                  onChange={(value) => setNewRule(prev => ({ ...prev, discountType: value }))}
                />
                <Input
                  label="Discount Value"
                  type="number"
                  value={newRule?.discountValue}
                  onChange={(e) => setNewRule(prev => ({ ...prev, discountValue: e?.target?.value }))}
                  placeholder="10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Valid From"
                  type="date"
                  value={newRule?.validFrom}
                  onChange={(e) => setNewRule(prev => ({ ...prev, validFrom: e?.target?.value }))}
                />
                <Input
                  label="Valid To"
                  type="date"
                  value={newRule?.validTo}
                  onChange={(e) => setNewRule(prev => ({ ...prev, validTo: e?.target?.value }))}
                />
              </div>

              <Input
                label="Priority"
                type="number"
                value={newRule?.priority}
                onChange={(e) => setNewRule(prev => ({ ...prev, priority: parseInt(e?.target?.value) }))}
                description="Higher numbers have higher priority"
                min="1"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 mt-6">
            <Button variant="outline" onClick={handleCancelCreate}>
              Cancel
            </Button>
            <Button onClick={handleSaveNewRule}>
              Save Rule
            </Button>
          </div>
        </div>
      )}
      {/* Existing Rules */}
      <div className="p-6">
        {rules?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Zap" size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h4 className="font-medium mb-2">No pricing rules yet</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first dynamic pricing rule to automate discounts
            </p>
            <Button onClick={handleCreateRule} iconName="Plus">
              Create First Rule
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {rules?.map((rule) => (
              <div key={rule?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-medium">{rule?.name}</h4>
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getRuleStatusColor(rule)}`}>
                        {getRuleStatusText(rule)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Priority: {rule?.priority}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {rule?.description}
                    </p>
                    
                    <div className="text-sm">
                      <span className="font-medium">Condition:</span> {rule?.condition}
                    </div>
                    
                    <div className="text-sm mt-1">
                      <span className="font-medium">Discount:</span> 
                      {rule?.discountType === 'percentage' ? ` ${rule?.discountValue}%` : ` $${rule?.discountValue}`}
                    </div>
                    
                    {(rule?.validFrom || rule?.validTo) && (
                      <div className="text-xs text-muted-foreground mt-2">
                        Valid: {rule?.validFrom || 'Always'} - {rule?.validTo || 'Forever'}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onToggleRule(rule?.id)}
                      iconName={rule?.isActive ? "Pause" : "Play"}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteRule(rule?.id)}
                      iconName="Trash2"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingRuleEngine;