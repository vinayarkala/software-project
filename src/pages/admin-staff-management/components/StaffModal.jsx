import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const StaffModal = ({ isOpen, onClose, staff, onSave, mode = 'create' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    experience: '',
    photo: '',
    status: 'active',
    commission: '',
    workingDays: [],
    workingHours: { start: '09:00', end: '18:00' }
  });
  const [errors, setErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState('');

  useEffect(() => {
    if (staff && mode === 'edit') {
      setFormData({
        name: staff?.name || '',
        email: staff?.email || '',
        phone: staff?.phone || '',
        specialty: staff?.specialty || '',
        experience: staff?.experience?.toString() || '',
        photo: staff?.photo || '',
        status: staff?.status || 'active',
        commission: staff?.commission?.toString() || '',
        workingDays: staff?.workingDays || [],
        workingHours: staff?.workingHours || { start: '09:00', end: '18:00' }
      });
      setPhotoPreview(staff?.photo || '');
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        specialty: '',
        experience: '',
        photo: '',
        status: 'active',
        commission: '',
        workingDays: [],
        workingHours: { start: '09:00', end: '18:00' }
      });
      setPhotoPreview('');
    }
    setErrors({});
  }, [staff, mode, isOpen]);

  const specialtyOptions = [
    { value: 'Hair Stylist', label: 'Hair Stylist' },
    { value: 'Colorist', label: 'Colorist' },
    { value: 'Nail Technician', label: 'Nail Technician' },
    { value: 'Esthetician', label: 'Esthetician' },
    { value: 'Massage Therapist', label: 'Massage Therapist' },
    { value: 'Makeup Artist', label: 'Makeup Artist' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'on_leave', label: 'On Leave' }
  ];

  const dayOptions = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const photoUrl = e?.target?.result;
        setPhotoPreview(photoUrl);
        handleInputChange('photo', photoUrl);
      };
      reader?.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) newErrors.name = 'Name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone is required';
    if (!formData?.specialty) newErrors.specialty = 'Specialty is required';
    if (!formData?.experience) newErrors.experience = 'Experience is required';
    if (!formData?.commission) newErrors.commission = 'Commission rate is required';
    if (formData?.workingDays?.length === 0) newErrors.workingDays = 'Select at least one working day';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        experience: parseInt(formData?.experience),
        commission: parseFloat(formData?.commission),
        id: staff?.id || Date.now()
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-3 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">
            {mode === 'edit' ? 'Edit Staff Member' : 'Add New Staff Member'}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Photo Upload */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-muted border-2 border-dashed border-border">
              {photoPreview ? (
                <Image
                  src={photoPreview}
                  alt="Staff member profile photo preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Icon name="User" size={32} className="text-muted-foreground" />
                </div>
              )}
            </div>
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('photo-upload')?.click()}
              >
                <Icon name="Upload" size={16} className="mr-2" />
                Upload Photo
              </Button>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              error={errors?.name}
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              value={formData?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              error={errors?.phone}
              required
            />
            <Select
              label="Specialty"
              options={specialtyOptions}
              value={formData?.specialty}
              onChange={(value) => handleInputChange('specialty', value)}
              error={errors?.specialty}
              required
            />
            <Input
              label="Years of Experience"
              type="number"
              min="0"
              max="50"
              value={formData?.experience}
              onChange={(e) => handleInputChange('experience', e?.target?.value)}
              error={errors?.experience}
              required
            />
            <Select
              label="Employment Status"
              options={statusOptions}
              value={formData?.status}
              onChange={(value) => handleInputChange('status', value)}
              required
            />
          </div>

          {/* Commission */}
          <Input
            label="Commission Rate (%)"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={formData?.commission}
            onChange={(e) => handleInputChange('commission', e?.target?.value)}
            error={errors?.commission}
            description="Percentage of service revenue"
            required
          />

          {/* Working Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Working Schedule</h3>
            
            <Select
              label="Working Days"
              options={dayOptions}
              value={formData?.workingDays}
              onChange={(value) => handleInputChange('workingDays', value)}
              error={errors?.workingDays}
              multiple
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Start Time"
                type="time"
                value={formData?.workingHours?.start}
                onChange={(e) => handleInputChange('workingHours', {
                  ...formData?.workingHours,
                  start: e?.target?.value
                })}
                required
              />
              <Input
                label="End Time"
                type="time"
                value={formData?.workingHours?.end}
                onChange={(e) => handleInputChange('workingHours', {
                  ...formData?.workingHours,
                  end: e?.target?.value
                })}
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default">
              {mode === 'edit' ? 'Update Staff' : 'Add Staff'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StaffModal;