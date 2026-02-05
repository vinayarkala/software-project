import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CustomerTable = ({ customers, onViewCustomer, onMessageCustomer, onBulkAction }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loyaltyFilter, setLoyaltyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedCustomers, setSelectedCustomers] = useState([]);

  const loyaltyOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: 'bronze', label: 'Bronze' },
    { value: 'silver', label: 'Silver' },
    { value: 'gold', label: 'Gold' },
    { value: 'platinum', label: 'Platinum' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'lifetimeValue', label: 'Lifetime Value' },
    { value: 'lastVisit', label: 'Last Visit' },
    { value: 'totalBookings', label: 'Total Bookings' }
  ];

  const filteredCustomers = customers?.filter(customer => {
      const matchesSearch = customer?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           customer?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesLoyalty = loyaltyFilter === 'all' || customer?.loyaltyTier === loyaltyFilter;
      return matchesSearch && matchesLoyalty;
    })?.sort((a, b) => {
      let aValue = a?.[sortBy];
      let bValue = b?.[sortBy];
      
      if (sortBy === 'lifetimeValue') {
        aValue = parseFloat(aValue?.replace('$', '')?.replace(',', ''));
        bValue = parseFloat(bValue?.replace('$', '')?.replace(',', ''));
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handleSelectAll = (e) => {
    if (e?.target?.checked) {
      setSelectedCustomers(filteredCustomers?.map(c => c?.id));
    } else {
      setSelectedCustomers([]);
    }
  };

  const handleSelectCustomer = (customerId) => {
    setSelectedCustomers(prev => 
      prev?.includes(customerId) 
        ? prev?.filter(id => id !== customerId)
        : [...prev, customerId]
    );
  };

  const getLoyaltyBadgeColor = (tier) => {
    const colors = {
      bronze: 'bg-amber-100 text-amber-800',
      silver: 'bg-gray-100 text-gray-800',
      gold: 'bg-yellow-100 text-yellow-800',
      platinum: 'bg-purple-100 text-purple-800'
    };
    return colors?.[tier] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Table Header with Controls */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="flex-1 max-w-md">
              <Input
                type="search"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                options={loyaltyOptions}
                value={loyaltyFilter}
                onChange={setLoyaltyFilter}
                placeholder="Filter by tier"
                className="w-40"
              />
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={setSortBy}
                placeholder="Sort by"
                className="w-40"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                <Icon name={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'} size={16} />
              </Button>
            </div>
          </div>
          
          {selectedCustomers?.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {selectedCustomers?.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('message', selectedCustomers)}
              >
                <Icon name="MessageSquare" size={16} className="mr-2" />
                Message
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('export', selectedCustomers)}
              >
                <Icon name="Download" size={16} className="mr-2" />
                Export
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="p-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedCustomers?.length === filteredCustomers?.length && filteredCustomers?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Customer</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Contact</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Loyalty Tier</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Bookings</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Lifetime Value</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Last Visit</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers?.map((customer) => (
              <tr key={customer?.id} className="border-b border-border hover:bg-muted/20">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedCustomers?.includes(customer?.id)}
                    onChange={() => handleSelectCustomer(customer?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={customer?.avatar}
                      alt={customer?.avatarAlt}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{customer?.name}</div>
                      <div className="text-sm text-muted-foreground">ID: {customer?.id}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm">
                    <div className="text-foreground">{customer?.email}</div>
                    <div className="text-muted-foreground">{customer?.phone}</div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getLoyaltyBadgeColor(customer?.loyaltyTier)}`}>
                    {customer?.loyaltyTier}
                  </span>
                </td>
                <td className="p-4">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">{customer?.totalBookings}</div>
                    <div className="text-muted-foreground">Total</div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-foreground">{customer?.lifetimeValue}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm text-muted-foreground">{customer?.lastVisit}</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewCustomer(customer)}
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onMessageCustomer(customer)}
                    >
                      <Icon name="MessageSquare" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden">
        {filteredCustomers?.map((customer) => (
          <div key={customer?.id} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={selectedCustomers?.includes(customer?.id)}
                  onChange={() => handleSelectCustomer(customer?.id)}
                  className="rounded border-border mt-1"
                />
                <Image
                  src={customer?.avatar}
                  alt={customer?.avatarAlt}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-foreground">{customer?.name}</div>
                  <div className="text-sm text-muted-foreground">{customer?.email}</div>
                </div>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getLoyaltyBadgeColor(customer?.loyaltyTier)}`}>
                {customer?.loyaltyTier}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
              <div>
                <span className="text-muted-foreground">Bookings:</span>
                <span className="ml-1 font-medium">{customer?.totalBookings}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Value:</span>
                <span className="ml-1 font-medium">{customer?.lifetimeValue}</span>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Last Visit:</span>
                <span className="ml-1">{customer?.lastVisit}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewCustomer(customer)}
                className="flex-1"
              >
                <Icon name="Eye" size={16} className="mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onMessageCustomer(customer)}
                className="flex-1"
              >
                <Icon name="MessageSquare" size={16} className="mr-2" />
                Message
              </Button>
            </div>
          </div>
        ))}
      </div>
      {filteredCustomers?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No customers found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default CustomerTable;