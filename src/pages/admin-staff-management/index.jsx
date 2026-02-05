import React, { useState, useMemo } from 'react';
import Icon from '../../components/AppIcon';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import StaffTable from './components/StaffTable';
import StaffModal from './components/StaffModal';
import StaffFilters from './components/StaffFilters';
import StaffProfileModal from './components/StaffProfileModal';
import ScheduleModal from './components/ScheduleModal';

const AdminStaffManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [currentStaff, setCurrentStaff] = useState(null);
  const [modalMode, setModalMode] = useState('create');

  // Mock staff data
  const staffData = [
  {
    id: 1,
    name: "Sarah Johnson",
    employeeId: "EMP001",
    email: "sarah.johnson@saloncare.com",
    phone: "(555) 123-4567",
    specialty: "Hair Stylist",
    experience: 8,
    photo: "https://images.unsplash.com/photo-1654727169791-7f46d0dfc1a3",
    photoAlt: "Professional headshot of blonde woman with shoulder-length hair in black blazer smiling at camera",
    status: "active",
    rating: 4.9,
    reviews: 127,
    bookings: 45,
    commission: 15.5,
    revenue: 3250,
    workingDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
    workingHours: { start: "09:00", end: "18:00" }
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    employeeId: "EMP002",
    email: "michael.rodriguez@saloncare.com",
    phone: "(555) 234-5678",
    specialty: "Colorist",
    experience: 6,
    photo: "https://images.unsplash.com/photo-1588178457501-31b7688a41a0",
    photoAlt: "Professional headshot of Hispanic man with short black hair in navy suit smiling confidently",
    status: "active",
    rating: 4.8,
    reviews: 98,
    bookings: 38,
    commission: 18.0,
    revenue: 2890,
    workingDays: ["tuesday", "wednesday", "thursday", "friday", "saturday"],
    workingHours: { start: "10:00", end: "19:00" }
  },
  {
    id: 3,
    name: "Emily Chen",
    employeeId: "EMP003",
    email: "emily.chen@saloncare.com",
    phone: "(555) 345-6789",
    specialty: "Nail Technician",
    experience: 4,
    photo: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
    photoAlt: "Professional headshot of Asian woman with long black hair in white blouse smiling warmly",
    status: "active",
    rating: 4.7,
    reviews: 156,
    bookings: 52,
    commission: 12.0,
    revenue: 2150,
    workingDays: ["monday", "wednesday", "thursday", "friday", "saturday"],
    workingHours: { start: "09:30", end: "17:30" }
  },
  {
    id: 4,
    name: "David Thompson",
    employeeId: "EMP004",
    email: "david.thompson@saloncare.com",
    phone: "(555) 456-7890",
    specialty: "Massage Therapist",
    experience: 10,
    photo: "https://images.unsplash.com/photo-1623184663110-89ba5b565eb6",
    photoAlt: "Professional headshot of Caucasian man with brown hair and beard in gray shirt smiling professionally",
    status: "on_leave",
    rating: 4.9,
    reviews: 89,
    bookings: 0,
    commission: 20.0,
    revenue: 0,
    workingDays: ["monday", "tuesday", "thursday", "friday"],
    workingHours: { start: "11:00", end: "20:00" }
  },
  {
    id: 5,
    name: "Jessica Martinez",
    employeeId: "EMP005",
    email: "jessica.martinez@saloncare.com",
    phone: "(555) 567-8901",
    specialty: "Esthetician",
    experience: 5,
    photo: "https://images.unsplash.com/photo-1595218841793-d38b949402d2",
    photoAlt: "Professional headshot of Latina woman with curly brown hair in teal top smiling brightly",
    status: "active",
    rating: 4.6,
    reviews: 73,
    bookings: 29,
    commission: 16.5,
    revenue: 1980,
    workingDays: ["tuesday", "wednesday", "friday", "saturday", "sunday"],
    workingHours: { start: "10:00", end: "18:00" }
  },
  {
    id: 6,
    name: "Robert Kim",
    employeeId: "EMP006",
    email: "robert.kim@saloncare.com",
    phone: "(555) 678-9012",
    specialty: "Makeup Artist",
    experience: 3,
    photo: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
    photoAlt: "Professional headshot of Asian man with styled black hair in dark suit smiling confidently",
    status: "inactive",
    rating: 4.4,
    reviews: 42,
    bookings: 0,
    commission: 14.0,
    revenue: 0,
    workingDays: ["friday", "saturday", "sunday"],
    workingHours: { start: "12:00", end: "21:00" }
  }];


  // Filter staff based on search and filters
  const filteredStaff = useMemo(() => {
    return staffData?.filter((staff) => {
      const matchesSearch = staff?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      staff?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      staff?.specialty?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesSpecialty = !selectedSpecialty || staff?.specialty === selectedSpecialty;
      const matchesStatus = !selectedStatus || staff?.status === selectedStatus;

      return matchesSearch && matchesSpecialty && matchesStatus;
    });
  }, [searchTerm, selectedSpecialty, selectedStatus]);

  // Staff selection handlers
  const handleSelectStaff = (staffId) => {
    setSelectedStaff((prev) =>
    prev?.includes(staffId) ?
    prev?.filter((id) => id !== staffId) :
    [...prev, staffId]
    );
  };

  const handleSelectAll = () => {
    setSelectedStaff(
      selectedStaff?.length === filteredStaff?.length ?
      [] :
      filteredStaff?.map((staff) => staff?.id)
    );
  };

  // Modal handlers
  const handleAddStaff = () => {
    setCurrentStaff(null);
    setModalMode('create');
    setIsStaffModalOpen(true);
  };

  const handleEditStaff = (staff) => {
    setCurrentStaff(staff);
    setModalMode('edit');
    setIsStaffModalOpen(true);
  };

  const handleViewProfile = (staff) => {
    setCurrentStaff(staff);
    setIsProfileModalOpen(true);
  };

  const handleManageSchedule = (staff) => {
    setCurrentStaff(staff);
    setIsScheduleModalOpen(true);
  };

  const handleSaveStaff = (staffData) => {
    console.log('Save staff:', staffData);
    setIsStaffModalOpen(false);
    setCurrentStaff(null);
  };

  const handleBulkAction = (action, staffIds) => {
    if (action === 'clear') {
      setSelectedStaff([]);
      return;
    }
    console.log('Bulk action:', action, 'for staff:', staffIds);
  };

  const handleExport = () => {
    console.log('Export staff data');
  };

  // Statistics
  const stats = {
    total: staffData?.length,
    active: staffData?.filter((s) => s?.status === 'active')?.length,
    onLeave: staffData?.filter((s) => s?.status === 'on_leave')?.length,
    avgRating: (staffData?.reduce((sum, s) => sum + s?.rating, 0) / staffData?.length)?.toFixed(1),
    totalBookings: staffData?.reduce((sum, s) => sum + s?.bookings, 0)
  };

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="admin" isAuthenticated={true} currentRoute="/admin-staff-management" />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Staff Management</h1>
                <p className="text-muted-foreground mt-2">
                  Manage your salon staff, schedules, and performance metrics
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{stats?.total}</div>
                  <div className="text-sm text-muted-foreground">Total Staff</div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-success">{stats?.active}</div>
                    <div className="text-sm text-muted-foreground">Active Staff</div>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name="Users" size={24} className="text-success" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-warning">{stats?.onLeave}</div>
                    <div className="text-sm text-muted-foreground">On Leave</div>
                  </div>
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Icon name="Clock" size={24} className="text-warning" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">{stats?.avgRating}</div>
                    <div className="text-sm text-muted-foreground">Avg Rating</div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Star" size={24} className="text-primary" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-accent">{stats?.totalBookings}</div>
                    <div className="text-sm text-muted-foreground">Total Bookings</div>
                  </div>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name="Calendar" size={24} className="text-accent" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6">
            <StaffFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedSpecialty={selectedSpecialty}
              onSpecialtyChange={setSelectedSpecialty}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              selectedStaff={selectedStaff}
              onBulkAction={handleBulkAction}
              onAddStaff={handleAddStaff}
              onExport={handleExport} />

          </div>

          {/* Staff Table */}
          <StaffTable
            staff={filteredStaff}
            onEdit={handleEditStaff}
            onViewProfile={handleViewProfile}
            onManageSchedule={handleManageSchedule}
            selectedStaff={selectedStaff}
            onSelectStaff={handleSelectStaff}
            onSelectAll={handleSelectAll}
            onDelete={(staffId) => console.log('Delete staff:', staffId)} />


          {/* Empty State */}
          {filteredStaff?.length === 0 &&
          <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No staff members found</h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm || selectedSpecialty || selectedStatus ?
              'Try adjusting your search criteria or filters' : 'Get started by adding your first staff member'
              }
              </p>
              {!searchTerm && !selectedSpecialty && !selectedStatus &&
            <button
              onClick={handleAddStaff}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200">

                  <Icon name="Plus" size={16} className="mr-2 inline" />
                  Add First Staff Member
                </button>
            }
            </div>
          }
        </div>
      </main>
      {/* Modals */}
      <StaffModal
        isOpen={isStaffModalOpen}
        onClose={() => setIsStaffModalOpen(false)}
        staff={currentStaff}
        onSave={handleSaveStaff}
        mode={modalMode} />

      <StaffProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        staff={currentStaff} />

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        staff={currentStaff} />

      {/* Floating Components */}
      <FloatingChat />
      <AdminQuickActions userRole="admin" isVisible={true} />
    </div>);

};

export default AdminStaffManagement;