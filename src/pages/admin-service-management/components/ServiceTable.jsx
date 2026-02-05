import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceTable = ({ services, onEdit, onDuplicate, onArchive, onBulkAction, selectedServices, onSelectService, onSelectAll }) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedServices = [...services]?.sort((a, b) => {
    const aValue = a?.[sortField];
    const bValue = b?.[sortField];
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'inactive': return 'bg-muted text-muted-foreground';
      case 'archived': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header with Bulk Actions */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedServices?.length === services?.length}
                onChange={onSelectAll}
                className="rounded border-border"
              />
              <span className="text-sm font-medium">
                {selectedServices?.length > 0 ? `${selectedServices?.length} selected` : 'Select all'}
              </span>
            </label>
            
            {selectedServices?.length > 0 && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('activate')}
                  iconName="CheckCircle"
                  iconPosition="left"
                >
                  Activate
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('deactivate')}
                  iconName="XCircle"
                  iconPosition="left"
                >
                  Deactivate
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onBulkAction('archive')}
                  iconName="Archive"
                  iconPosition="left"
                >
                  Archive
                </Button>
              </div>
            )}
          </div>
          
          <div className="text-sm text-muted-foreground">
            {services?.length} services total
          </div>
        </div>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/20">
            <tr>
              <th className="w-12 p-4"></th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 font-medium text-sm hover:text-primary"
                >
                  <span>Service</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center space-x-1 font-medium text-sm hover:text-primary"
                >
                  <span>Category</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('price')}
                  className="flex items-center space-x-1 font-medium text-sm hover:text-primary"
                >
                  <span>Price</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('duration')}
                  className="flex items-center space-x-1 font-medium text-sm hover:text-primary"
                >
                  <span>Duration</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">Staff</th>
              <th className="text-left p-4">Status</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedServices?.map((service) => (
              <tr key={service?.id} className="border-b border-border hover:bg-muted/10">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedServices?.includes(service?.id)}
                    onChange={() => onSelectService(service?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={service?.image}
                        alt={service?.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{service?.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">
                        {service?.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-secondary/20 text-secondary-foreground">
                    {service?.category}
                  </span>
                </td>
                <td className="p-4">
                  <div className="font-medium text-sm">${service?.price}</div>
                  {service?.originalPrice && service?.originalPrice !== service?.price && (
                    <div className="text-xs text-muted-foreground line-through">
                      ${service?.originalPrice}
                    </div>
                  )}
                </td>
                <td className="p-4">
                  <span className="text-sm">{service?.duration} min</span>
                </td>
                <td className="p-4">
                  <div className="flex -space-x-2">
                    {service?.staff?.slice(0, 3)?.map((staff, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-card overflow-hidden"
                        title={staff?.name}
                      >
                        <Image
                          src={staff?.avatar}
                          alt={staff?.avatarAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {service?.staff?.length > 3 && (
                      <div className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center">
                        <span className="text-xs font-medium">+{service?.staff?.length - 3}</span>
                      </div>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(service?.status)}`}>
                    {service?.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(service)}
                      iconName="Edit"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDuplicate(service)}
                      iconName="Copy"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onArchive(service)}
                      iconName="Archive"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4 p-4">
        {sortedServices?.map((service) => (
          <div key={service?.id} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedServices?.includes(service?.id)}
                  onChange={() => onSelectService(service?.id)}
                  className="rounded border-border"
                />
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={service?.image}
                    alt={service?.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-sm">{service?.name}</div>
                  <div className="text-xs text-muted-foreground">{service?.category}</div>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(service?.status)}`}>
                {service?.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Price:</span>
                <span className="ml-2 font-medium">${service?.price}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <span className="ml-2">{service?.duration} min</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {service?.staff?.slice(0, 3)?.map((staff, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full border-2 border-card overflow-hidden"
                    title={staff?.name}
                  >
                    <Image
                      src={staff?.avatar}
                      alt={staff?.avatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                {service?.staff?.length > 3 && (
                  <div className="w-6 h-6 rounded-full border-2 border-card bg-muted flex items-center justify-center">
                    <span className="text-xs">+{service?.staff?.length - 3}</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(service)}
                  iconName="Edit"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDuplicate(service)}
                  iconName="Copy"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onArchive(service)}
                  iconName="Archive"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceTable;