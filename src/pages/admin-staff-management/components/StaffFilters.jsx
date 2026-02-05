import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const StaffFilters = ({ 
  searchTerm, 
  onSearchChange, 
  selectedSpecialty, 
  onSpecialtyChange, 
  selectedStatus, 
  onStatusChange,
  selectedStaff,
  onBulkAction,
  onAddStaff,
  onExport
}) => {
  const specialtyOptions = [
    { value: '', label: 'All Specialties' },
    { value: 'Hair Stylist', label: 'Hair Stylist' },
    { value: 'Colorist', label: 'Colorist' },
    { value: 'Nail Technician', label: 'Nail Technician' },
    { value: 'Esthetician', label: 'Esthetician' },
    { value: 'Massage Therapist', label: 'Massage Therapist' },
    { value: 'Makeup Artist', label: 'Makeup Artist' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'on_leave', label: 'On Leave' }
  ];

  const bulkActionOptions = [
    { value: '', label: 'Bulk Actions' },
    { value: 'activate', label: 'Activate Selected' },
    { value: 'deactivate', label: 'Deactivate Selected' },
    { value: 'schedule', label: 'Update Schedule' },
    { value: 'export', label: 'Export Selected' }
  ];

  const handleBulkActionChange = (action) => {
    if (action && selectedStaff?.length > 0) {
      onBulkAction(action, selectedStaff);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      {/* Top Row - Search and Primary Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <Input
              type="text"
              placeholder="Search staff by name, email, or specialty..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={onExport}>
            <Icon name="Download" size={16} className="mr-2" />
            Export
          </Button>
          <Button variant="default" onClick={onAddStaff}>
            <Icon name="Plus" size={16} className="mr-2" />
            Add Staff
          </Button>
        </div>
      </div>
      {/* Filter Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Select
          label="Filter by Specialty"
          options={specialtyOptions}
          value={selectedSpecialty}
          onChange={onSpecialtyChange}
        />
        
        <Select
          label="Filter by Status"
          options={statusOptions}
          value={selectedStatus}
          onChange={onStatusChange}
        />
        
        <Select
          label="Bulk Actions"
          options={bulkActionOptions}
          value=""
          onChange={handleBulkActionChange}
          disabled={selectedStaff?.length === 0}
        />

        <div className="flex items-end">
          <Button 
            variant="outline" 
            fullWidth
            disabled={selectedStaff?.length === 0}
            className="h-10"
          >
            <Icon name="Settings" size={16} className="mr-2" />
            Advanced Filters
          </Button>
        </div>
      </div>
      {/* Selection Summary */}
      {selectedStaff?.length > 0 && (
        <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/20 rounded-md">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-primary" />
            <span className="text-sm font-medium">
              {selectedStaff?.length} staff member{selectedStaff?.length !== 1 ? 's' : ''} selected
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onBulkAction('clear', [])}>
            Clear Selection
          </Button>
        </div>
      )}
    </div>
  );
};

export default StaffFilters;