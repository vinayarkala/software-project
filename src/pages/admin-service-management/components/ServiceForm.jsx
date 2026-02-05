import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';


const ServiceForm = ({ service, onSave, onCancel, categories, staff }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    originalPrice: '',
    duration: '',
    status: 'active',
    staff: [],
    images: [],
    features: [],
    requirements: ''
  });

  const [newFeature, setNewFeature] = useState('');
  const [draggedOver, setDraggedOver] = useState(false);

  useEffect(() => {
    if (service) {
      setFormData({
        name: service?.name || '',
        description: service?.description || '',
        category: service?.category || '',
        price: service?.price || '',
        originalPrice: service?.originalPrice || '',
        duration: service?.duration || '',
        status: service?.status || 'active',
        staff: service?.staff?.map(s => s?.id) || [],
        images: service?.images || [service?.image],
        features: service?.features || [],
        requirements: service?.requirements || ''
      });
    }
  }, [service]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e?.target?.files);
    files?.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({
          ...prev,
          images: [...prev?.images, event?.target?.result]
        }));
      };
      reader?.readAsDataURL(file);
    });
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    setDraggedOver(true);
  };

  const handleDragLeave = () => {
    setDraggedOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setDraggedOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    files?.forEach(file => {
      if (file?.type?.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setFormData(prev => ({
            ...prev,
            images: [...prev?.images, event?.target?.result]
          }));
        };
        reader?.readAsDataURL(file);
      }
    });
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev?.images?.filter((_, i) => i !== index)
    }));
  };

  const addFeature = () => {
    if (newFeature?.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev?.features, newFeature?.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index) => {
    setFormData(prev => ({
      ...prev,
      features: prev?.features?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSave(formData);
  };

  const categoryOptions = categories?.map(cat => ({
    value: cat?.id,
    label: cat?.name
  }));

  const staffOptions = staff?.map(member => ({
    value: member?.id,
    label: member?.name,
    description: member?.specialization
  }));

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'archived', label: 'Archived' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          {service ? 'Edit Service' : 'Add New Service'}
        </h2>
        <Button variant="ghost" onClick={onCancel} iconName="X" />
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              label="Service Name"
              type="text"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              placeholder="Enter service name"
              required
            />

            <Select
              label="Category"
              options={categoryOptions}
              value={formData?.category}
              onChange={(value) => handleInputChange('category', value)}
              placeholder="Select category"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price ($)"
                type="number"
                value={formData?.price}
                onChange={(e) => handleInputChange('price', e?.target?.value)}
                placeholder="0.00"
                required
              />
              <Input
                label="Original Price ($)"
                type="number"
                value={formData?.originalPrice}
                onChange={(e) => handleInputChange('originalPrice', e?.target?.value)}
                placeholder="0.00"
                description="Leave empty if no discount"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Duration (minutes)"
                type="number"
                value={formData?.duration}
                onChange={(e) => handleInputChange('duration', e?.target?.value)}
                placeholder="60"
                required
              />
              <Select
                label="Status"
                options={statusOptions}
                value={formData?.status}
                onChange={(value) => handleInputChange('status', value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                placeholder="Describe the service..."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Special Requirements</label>
              <textarea
                value={formData?.requirements}
                onChange={(e) => handleInputChange('requirements', e?.target?.value)}
                placeholder="Any special requirements or preparations..."
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>

        {/* Staff Assignment */}
        <div>
          <Select
            label="Assigned Staff"
            description="Select staff members who can perform this service"
            options={staffOptions}
            value={formData?.staff}
            onChange={(value) => handleInputChange('staff', value)}
            multiple
            searchable
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Service Images</label>
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              draggedOver ? 'border-primary bg-primary/5' : 'border-border'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <Icon name="Upload" size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-2">
              Drag and drop images here, or click to select
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById('image-upload')?.click()}
            >
              Select Images
            </Button>
          </div>

          {/* Image Preview */}
          {formData?.images?.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              {formData?.images?.map((image, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={image}
                      alt={`Service image ${index + 1} showing treatment setup`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Service Features */}
        <div>
          <label className="block text-sm font-medium mb-2">Service Features</label>
          <div className="flex space-x-2 mb-3">
            <Input
              type="text"
              value={newFeature}
              onChange={(e) => setNewFeature(e?.target?.value)}
              placeholder="Add a feature..."
              className="flex-1"
            />
            <Button
              type="button"
              onClick={addFeature}
              iconName="Plus"
            >
              Add
            </Button>
          </div>
          
          {formData?.features?.length > 0 && (
            <div className="space-y-2">
              {formData?.features?.map((feature, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                  <span className="text-sm">{feature}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFeature(index)}
                    iconName="X"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="default"
          >
            {service ? 'Update Service' : 'Create Service'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ServiceForm;