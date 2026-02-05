import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ScheduleModal = ({ isOpen, onClose, staff }) => {
  const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.split('T')?.[0]);
  const [scheduleView, setScheduleView] = useState('week'); // 'week' or 'month'

  if (!isOpen || !staff) return null;

  // Mock schedule data
  const weeklySchedule = [
    {
      date: '2024-10-24',
      day: 'Thursday',
      appointments: [
        { id: 1, time: '09:00', client: 'Sarah Johnson', service: 'Hair Cut & Style', duration: 90, status: 'confirmed' },
        { id: 2, time: '11:00', client: 'Mike Chen', service: 'Hair Coloring', duration: 120, status: 'confirmed' },
        { id: 3, time: '14:00', client: 'Emma Davis', service: 'Blowout', duration: 60, status: 'pending' },
        { id: 4, time: '16:00', client: 'Available', service: '', duration: 60, status: 'available' }
      ]
    },
    {
      date: '2024-10-25',
      day: 'Friday',
      appointments: [
        { id: 5, time: '09:30', client: 'Lisa Wang', service: 'Hair Cut', duration: 60, status: 'confirmed' },
        { id: 6, time: '11:00', client: 'Available', service: '', duration: 120, status: 'available' },
        { id: 7, time: '14:30', client: 'John Smith', service: 'Beard Trim', duration: 30, status: 'confirmed' },
        { id: 8, time: '15:30', client: 'Available', service: '', duration: 90, status: 'available' }
      ]
    }
  ];

  const viewOptions = [
    { value: 'week', label: 'Week View' },
    { value: 'month', label: 'Month View' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { bg: 'bg-success/10', text: 'text-success', label: 'Confirmed' },
      pending: { bg: 'bg-warning/10', text: 'text-warning', label: 'Pending' },
      available: { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Available' },
      blocked: { bg: 'bg-error/10', text: 'text-error', label: 'Blocked' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.available;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.bg} ${config?.text}`}>
        {config?.label}
      </span>
    );
  };

  const handleBlockTime = (date, time) => {
    console.log('Block time:', date, time);
  };

  const handleAddAppointment = (date, time) => {
    console.log('Add appointment:', date, time);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-3 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold">Manage Schedule - {staff?.name}</h2>
            <p className="text-sm text-muted-foreground">{staff?.specialty}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Controls */}
        <div className="p-6 border-b border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e?.target?.value)}
                className="w-auto"
              />
              <Select
                options={viewOptions}
                value={scheduleView}
                onChange={setScheduleView}
                className="w-auto"
              />
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Icon name="Download" size={16} className="mr-2" />
                Export Schedule
              </Button>
              <Button variant="default" size="sm">
                <Icon name="Plus" size={16} className="mr-2" />
                Add Appointment
              </Button>
            </div>
          </div>
        </div>

        {/* Schedule Content */}
        <div className="p-6">
          {scheduleView === 'week' && (
            <div className="space-y-6">
              {weeklySchedule?.map((day) => (
                <div key={day?.date} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">
                      {day?.day}, {new Date(day.date)?.toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </h3>
                    <div className="text-sm text-muted-foreground">
                      {day?.appointments?.filter(apt => apt?.status === 'confirmed')?.length} appointments
                    </div>
                  </div>
                  
                  <div className="grid gap-2">
                    {day?.appointments?.map((appointment) => (
                      <div
                        key={appointment?.id}
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          appointment?.status === 'available' ?'border-dashed border-muted bg-muted/20' :'border-border bg-card'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-sm font-medium w-16">
                            {appointment?.time}
                          </div>
                          <div className="flex-1">
                            {appointment?.status === 'available' ? (
                              <div className="text-muted-foreground">
                                Available slot ({appointment?.duration} min)
                              </div>
                            ) : (
                              <div>
                                <div className="font-medium">{appointment?.client}</div>
                                <div className="text-sm text-muted-foreground">
                                  {appointment?.service} • {appointment?.duration} min
                                </div>
                              </div>
                            )}
                          </div>
                          {getStatusBadge(appointment?.status)}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {appointment?.status === 'available' ? (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAddAppointment(day?.date, appointment?.time)}
                              >
                                <Icon name="Plus" size={14} className="mr-1" />
                                Book
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleBlockTime(day?.date, appointment?.time)}
                              >
                                <Icon name="X" size={14} className="mr-1" />
                                Block
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button variant="ghost" size="sm">
                                <Icon name="Edit" size={14} />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Icon name="MessageSquare" size={14} />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {scheduleView === 'month' && (
            <div className="bg-muted/20 rounded-lg p-8 text-center">
              <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Month View</h3>
              <p className="text-muted-foreground">
                Month view calendar will be displayed here with appointment overview
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Working Hours: {staff?.workingHours?.start} - {staff?.workingHours?.end}
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button variant="default">
              <Icon name="Save" size={16} className="mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;