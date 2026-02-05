import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import ServiceTable from './components/ServiceTable';
import ServiceForm from './components/ServiceForm';
import PricingRuleEngine from './components/PricingRuleEngine';
import ServiceAnalytics from './components/ServiceAnalytics';
import CategoryManager from './components/CategoryManager';

const AdminServiceManagement = () => {
  const [activeTab, setActiveTab] = useState('services');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingService, setEditingService] = useState(null);

  // Mock data
  const [services, setServices] = useState([
  {
    id: 1,
    name: "Premium Facial Treatment",
    description: "Deep cleansing facial with organic products and relaxation techniques for glowing skin",
    category: "Facial Treatments",
    price: 85,
    originalPrice: 100,
    duration: 60,
    status: "active",
    image: "https://images.unsplash.com/photo-1722350766824-f8520e9676ac",
    imageAlt: "Woman receiving facial treatment with cucumber slices on eyes in spa setting",
    staff: [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1701232664370-39a8f24838cc",
      avatarAlt: "Professional headshot of blonde woman in white medical uniform smiling"
    },
    {
      id: 2,
      name: "Maria Garcia",
      avatar: "https://images.unsplash.com/photo-1708588619999-e483db610917",
      avatarAlt: "Professional portrait of Hispanic woman with dark hair in spa uniform"
    }],

    features: ["Organic products", "Steam treatment", "Face massage", "Moisturizing mask"],
    requirements: "Please arrive 10 minutes early and avoid makeup"
  },
  {
    id: 2,
    name: "Hair Styling & Blowout",
    description: "Professional hair styling with premium products for special occasions or everyday elegance",
    category: "Hair Services",
    price: 65,
    duration: 90,
    status: "active",
    image: "https://images.unsplash.com/photo-1614838280617-8a8f8e4cd04a",
    imageAlt: "Hairstylist working on client\'s blonde hair with professional styling tools",
    staff: [
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1699289644413-cb89a660a3b3",
      avatarAlt: "Young professional woman with brown hair in black salon uniform"
    }],

    features: ["Wash & condition", "Professional styling", "Heat protection", "Finishing spray"],
    requirements: "Hair should be clean or we can wash it for an additional fee"
  },
  {
    id: 3,
    name: "Gel Manicure",
    description: "Long-lasting gel manicure with nail shaping, cuticle care, and premium gel polish application",
    category: "Nail Services",
    price: 35,
    duration: 45,
    status: "active",
    image: "https://images.unsplash.com/photo-1715515975972-f8f7befe13d3",
    imageAlt: "Close-up of hands receiving professional manicure with red nail polish",
    staff: [
    {
      id: 4,
      name: "Lisa Chen",
      avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
      avatarAlt: "Asian woman with long black hair in professional nail technician attire"
    }],

    features: ["Nail shaping", "Cuticle care", "Base & top coat", "UV curing"],
    requirements: "Please remove any existing polish before appointment"
  },
  {
    id: 4,
    name: "Deep Tissue Massage",
    description: "Therapeutic massage targeting muscle tension and stress relief with aromatherapy oils",
    category: "Body Treatments",
    price: 95,
    duration: 75,
    status: "active",
    image: "https://images.unsplash.com/photo-1664549760921-2198b054a592",
    imageAlt: "Massage therapist performing deep tissue massage on client\'s back in spa room",
    staff: [
    {
      id: 5,
      name: "Michael Brown",
      avatar: "https://images.unsplash.com/photo-1668422550613-20e49bbaea38",
      avatarAlt: "Professional male massage therapist in white uniform with confident smile"
    }],

    features: ["Aromatherapy oils", "Pressure point therapy", "Muscle tension relief", "Relaxation techniques"],
    requirements: "Please inform us of any injuries or medical conditions"
  },
  {
    id: 5,
    name: "Eyebrow Shaping & Tinting",
    description: "Professional eyebrow shaping with precision tweezing and optional tinting for defined brows",
    category: "Beauty Services",
    price: 28,
    duration: 30,
    status: "inactive",
    image: "https://images.unsplash.com/photo-1733145819979-69e9d9bf5ad4",
    imageAlt: "Close-up of eyebrow shaping procedure with tweezers on client\'s face",
    staff: [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1701232664370-39a8f24838cc",
      avatarAlt: "Professional headshot of blonde woman in white medical uniform smiling"
    }],

    features: ["Precision shaping", "Optional tinting", "Aftercare advice", "Brow mapping"],
    requirements: "Avoid plucking brows 2 weeks before appointment"
  },
  {
    id: 6,
    name: "Hair Color & Highlights",
    description: "Professional hair coloring service with premium products and color consultation",
    category: "Hair Services",
    price: 120,
    originalPrice: 150,
    duration: 180,
    status: "active",
    image: "https://images.unsplash.com/photo-1612379172887-070d61c2c9c2",
    imageAlt: "Hair colorist applying highlights to client\'s hair with foil technique",
    staff: [
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1699289644413-cb89a660a3b3",
      avatarAlt: "Young professional woman with brown hair in black salon uniform"
    },
    {
      id: 6,
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1675034742143-151fc66c9d0b",
      avatarAlt: "Asian male hairstylist with styled hair in professional salon attire"
    }],

    features: ["Color consultation", "Premium products", "Toner application", "Styling included"],
    requirements: "Consultation required for major color changes"
  }]
  );

  const [categories, setCategories] = useState([
  {
    id: 1,
    name: "Hair Services",
    description: "Professional hair care and styling services",
    color: "#8B5CF6",
    icon: "Scissors",
    serviceCount: 2,
    parentId: null
  },
  {
    id: 2,
    name: "Facial Treatments",
    description: "Skincare and facial therapy services",
    color: "#06B6D4",
    icon: "Sparkles",
    serviceCount: 1,
    parentId: null
  },
  {
    id: 3,
    name: "Nail Services",
    description: "Manicure and pedicure services",
    color: "#10B981",
    icon: "Heart",
    serviceCount: 1,
    parentId: null
  },
  {
    id: 4,
    name: "Body Treatments",
    description: "Massage and body therapy services",
    color: "#F59E0B",
    icon: "Star",
    serviceCount: 1,
    parentId: null
  },
  {
    id: 5,
    name: "Beauty Services",
    description: "Eyebrow, lash and beauty enhancement",
    color: "#EC4899",
    icon: "Crown",
    serviceCount: 1,
    parentId: null
  }]
  );

  const [staff] = useState([
  { id: 1, name: "Sarah Johnson", specialization: "Facial Specialist" },
  { id: 2, name: "Maria Garcia", specialization: "Skincare Expert" },
  { id: 3, name: "Emma Wilson", specialization: "Hair Stylist" },
  { id: 4, name: "Lisa Chen", specialization: "Nail Technician" },
  { id: 5, name: "Michael Brown", specialization: "Massage Therapist" },
  { id: 6, name: "David Kim", specialization: "Color Specialist" }]
  );

  const [pricingRules, setPricingRules] = useState([
  {
    id: 1,
    name: "Gold Member Discount",
    description: "15% discount for gold tier loyalty members",
    condition: "Customer loyalty tier is gold",
    discountType: "percentage",
    discountValue: 15,
    priority: 2,
    isActive: true,
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    name: "First Time Customer",
    description: "20% discount for new customers",
    condition: "Customer is booking for the first time",
    discountType: "percentage",
    discountValue: 20,
    priority: 1,
    isActive: true,
    validFrom: "",
    validTo: "",
    createdAt: "2024-02-01T10:00:00Z"
  }]
  );

  const tabs = [
  { id: 'services', label: 'Services', icon: 'Scissors' },
  { id: 'categories', label: 'Categories', icon: 'FolderOpen' },
  { id: 'pricing', label: 'Pricing Rules', icon: 'Zap' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }];


  const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'archived', label: 'Archived' }];


  const categoryOptions = [
  { value: '', label: 'All Categories' },
  ...categories?.map((cat) => ({ value: cat?.name, label: cat?.name }))];


  // Filter services based on search and filters
  const filteredServices = services?.filter((service) => {
    const matchesSearch = service?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    service?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesCategory = !filterCategory || service?.category === filterCategory;
    const matchesStatus = !filterStatus || service?.status === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleSelectService = (serviceId) => {
    setSelectedServices((prev) =>
    prev?.includes(serviceId) ?
    prev?.filter((id) => id !== serviceId) :
    [...prev, serviceId]
    );
  };

  const handleSelectAll = () => {
    setSelectedServices(
      selectedServices?.length === filteredServices?.length ?
      [] :
      filteredServices?.map((service) => service?.id)
    );
  };

  const handleBulkAction = (action) => {
    const updatedServices = services?.map((service) => {
      if (selectedServices?.includes(service?.id)) {
        switch (action) {
          case 'activate':
            return { ...service, status: 'active' };
          case 'deactivate':
            return { ...service, status: 'inactive' };
          case 'archive':
            return { ...service, status: 'archived' };
          default:
            return service;
        }
      }
      return service;
    });

    setServices(updatedServices);
    setSelectedServices([]);
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setShowServiceForm(true);
  };

  const handleDuplicateService = (service) => {
    const duplicatedService = {
      ...service,
      id: Date.now(),
      name: `${service?.name} (Copy)`,
      status: 'inactive'
    };
    setServices((prev) => [...prev, duplicatedService]);
  };

  const handleArchiveService = (service) => {
    setServices((prev) =>
    prev?.map((s) =>
    s?.id === service?.id ? { ...s, status: 'archived' } : s
    )
    );
  };

  const handleSaveService = (serviceData) => {
    if (editingService) {
      setServices((prev) =>
      prev?.map((service) =>
      service?.id === editingService?.id ?
      { ...service, ...serviceData } :
      service
      )
      );
    } else {
      const newService = {
        ...serviceData,
        id: Date.now(),
        staff: staff?.filter((member) => serviceData?.staff?.includes(member?.id))
      };
      setServices((prev) => [...prev, newService]);
    }

    setShowServiceForm(false);
    setEditingService(null);
  };

  const handleSavePricingRule = (rule) => {
    setPricingRules((prev) => [...prev, rule]);
  };

  const handleDeletePricingRule = (ruleId) => {
    setPricingRules((prev) => prev?.filter((rule) => rule?.id !== ruleId));
  };

  const handleTogglePricingRule = (ruleId) => {
    setPricingRules((prev) =>
    prev?.map((rule) =>
    rule?.id === ruleId ? { ...rule, isActive: !rule?.isActive } : rule
    )
    );
  };

  const handleSaveCategory = (category) => {
    setCategories((prev) => [...prev, category]);
  };

  const handleUpdateCategory = (categoryId, updatedData) => {
    setCategories((prev) =>
    prev?.map((cat) =>
    cat?.id === categoryId ? { ...cat, ...updatedData } : cat
    )
    );
  };

  const handleDeleteCategory = (categoryId) => {
    setCategories((prev) => prev?.filter((cat) => cat?.id !== categoryId));
  };

  useEffect(() => {
    document.title = 'Admin Service Management - SalonCare Pro';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="admin"
        isAuthenticated={true}
        currentRoute="/admin-service-management" />

      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Service Management</h1>
                <p className="text-muted-foreground mt-2">
                  Manage your salon services, categories, pricing rules, and analytics
                </p>
              </div>
              
              {activeTab === 'services' &&
              <Button
                onClick={() => {
                  setEditingService(null);
                  setShowServiceForm(true);
                }}
                iconName="Plus"
                iconPosition="left">

                  Add Service
                </Button>
              }
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-border mb-8">
            <nav className="flex space-x-8">
              {tabs?.map((tab) =>
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab?.id ?
                'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'}`
                }>

                  <Icon name={tab?.icon} size={18} />
                  <span>{tab?.label}</span>
                </button>
              )}
            </nav>
          </div>

          {/* Services Tab */}
          {activeTab === 'services' &&
          <div className="space-y-6">
              {showServiceForm ?
            <ServiceForm
              service={editingService}
              onSave={handleSaveService}
              onCancel={() => {
                setShowServiceForm(false);
                setEditingService(null);
              }}
              categories={categories}
              staff={staff} /> :


            <>
                  {/* Filters and Search */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <Input
                    type="search"
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e?.target?.value)} />

                      
                      <Select
                    options={categoryOptions}
                    value={filterCategory}
                    onChange={setFilterCategory}
                    placeholder="Filter by category" />

                      
                      <Select
                    options={statusOptions}
                    value={filterStatus}
                    onChange={setFilterStatus}
                    placeholder="Filter by status" />

                      
                      <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setFilterCategory('');
                      setFilterStatus('');
                    }}
                    iconName="X"
                    iconPosition="left">

                        Clear Filters
                      </Button>
                    </div>
                  </div>

                  {/* Services Table */}
                  <ServiceTable
                services={filteredServices}
                onEdit={handleEditService}
                onDuplicate={handleDuplicateService}
                onArchive={handleArchiveService}
                onBulkAction={handleBulkAction}
                selectedServices={selectedServices}
                onSelectService={handleSelectService}
                onSelectAll={handleSelectAll} />

                </>
            }
            </div>
          }

          {/* Categories Tab */}
          {activeTab === 'categories' &&
          <CategoryManager
            categories={categories}
            onSaveCategory={handleSaveCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory} />

          }

          {/* Pricing Rules Tab */}
          {activeTab === 'pricing' &&
          <PricingRuleEngine
            rules={pricingRules}
            onSaveRule={handleSavePricingRule}
            onDeleteRule={handleDeletePricingRule}
            onToggleRule={handleTogglePricingRule} />

          }

          {/* Analytics Tab */}
          {activeTab === 'analytics' &&
          <ServiceAnalytics services={services} />
          }
        </div>
      </div>
      <FloatingChat />
      <AdminQuickActions userRole="admin" isVisible={true} />
    </div>);

};

export default AdminServiceManagement;