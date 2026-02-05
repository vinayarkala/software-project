import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StaffTable = ({ staff, onEdit, onViewProfile, onManageSchedule, onDelete, selectedStaff, onSelectStaff, onSelectAll }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedStaff = React.useMemo(() => {
    if (!sortConfig?.key) return staff;
    
    return [...staff]?.sort((a, b) => {
      if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [staff, sortConfig]);

  const getSortIcon = (columnKey) => {
    if (sortConfig?.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { bg: 'bg-success/10', text: 'text-success', label: 'Active' },
      inactive: { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Inactive' },
      on_leave: { bg: 'bg-warning/10', text: 'text-warning', label: 'On Leave' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.inactive;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.bg} ${config?.text}`}>
        {config?.label}
      </span>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="p-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedStaff?.length === staff?.length && staff?.length > 0}
                  onChange={onSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Staff</th>
              <th 
                className="p-4 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                onClick={() => handleSort('specialty')}
              >
                <div className="flex items-center space-x-1">
                  <span>Specialty</span>
                  {getSortIcon('specialty')}
                </div>
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Contact</th>
              <th 
                className="p-4 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center space-x-1">
                  <span>Status</span>
                  {getSortIcon('status')}
                </div>
              </th>
              <th 
                className="p-4 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                onClick={() => handleSort('rating')}
              >
                <div className="flex items-center space-x-1">
                  <span>Rating</span>
                  {getSortIcon('rating')}
                </div>
              </th>
              <th 
                className="p-4 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                onClick={() => handleSort('bookings')}
              >
                <div className="flex items-center space-x-1">
                  <span>Bookings</span>
                  {getSortIcon('bookings')}
                </div>
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedStaff?.map((member) => (
              <tr key={member?.id} className="border-b border-border hover:bg-muted/20">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedStaff?.includes(member?.id)}
                    onChange={() => onSelectStaff(member?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={member?.photo}
                        alt={member?.photoAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{member?.name}</div>
                      <div className="text-xs text-muted-foreground">ID: {member?.employeeId}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm">{member?.specialty}</div>
                  <div className="text-xs text-muted-foreground">{member?.experience} years exp.</div>
                </td>
                <td className="p-4">
                  <div className="text-sm">{member?.email}</div>
                  <div className="text-xs text-muted-foreground">{member?.phone}</div>
                </td>
                <td className="p-4">
                  {getStatusBadge(member?.status)}
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-sm font-medium">{member?.rating}</span>
                    <span className="text-xs text-muted-foreground">({member?.reviews})</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm font-medium">{member?.bookings}</div>
                  <div className="text-xs text-muted-foreground">this month</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewProfile(member)}
                      className="h-8 w-8"
                    >
                      <Icon name="Eye" size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(member)}
                      className="h-8 w-8"
                    >
                      <Icon name="Edit" size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onManageSchedule(member)}
                      className="h-8 w-8"
                    >
                      <Icon name="Calendar" size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {sortedStaff?.map((member) => (
          <div key={member?.id} className="bg-muted/20 rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={selectedStaff?.includes(member?.id)}
                  onChange={() => onSelectStaff(member?.id)}
                  className="rounded border-border mt-1"
                />
                <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={member?.photo}
                    alt={member?.photoAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium">{member?.name}</div>
                  <div className="text-sm text-muted-foreground">{member?.specialty}</div>
                </div>
              </div>
              {getStatusBadge(member?.status)}
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Contact</div>
                <div>{member?.email}</div>
                <div className="text-muted-foreground">{member?.phone}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Performance</div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={12} className="text-warning fill-current" />
                  <span>{member?.rating} ({member?.reviews})</span>
                </div>
                <div>{member?.bookings} bookings</div>
              </div>
            </div>
            
            <div className="flex space-x-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" onClick={() => onViewProfile(member)}>
                <Icon name="Eye" size={14} className="mr-1" />
                View
              </Button>
              <Button variant="outline" size="sm" onClick={() => onEdit(member)}>
                <Icon name="Edit" size={14} className="mr-1" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={() => onManageSchedule(member)}>
                <Icon name="Calendar" size={14} className="mr-1" />
                Schedule
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffTable;