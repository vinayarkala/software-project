import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import FilterPanel from './components/FilterPanel';
import ServiceGrid from './components/ServiceGrid';
import CategoryChips from './components/CategoryChips';
import SearchBar from './components/SearchBar';
import Button from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { salonService } from '../../services/salonService';

const ServiceBrowser = () => {
  const [loading, setLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const { user, userProfile } = useAuth();

  const [filters, setFilters] = useState({
    category: 'all',
    duration: 'all',
    sort: 'popularity',
    priceRange: [0, 500],
    search: '',
    staffAvailable: false
  });

  const searchSuggestions = [
    "Facial treatment", "Hair cut", "Manicure", "Massage", "Hair color",
    "Pedicure", "Anti-aging", "Deep cleansing", "Balayage", "Keratin treatment"
  ];

  const [filteredServices, setFilteredServices] = useState([]);

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      const { data: categoriesData } = await salonService?.getCategories();
      if (categoriesData) {
        const processedCategories = [
          { id: 'all', label: 'All Services', count: 0 },
          ...categoriesData?.map(cat => ({
            id: cat?.category_type,
            label: cat?.name,
            count: 0
          }))
        ];
        setCategories(processedCategories);
      }
    };
    
    loadCategories();
  }, []);

  // Load services with filters
  useEffect(() => {
    const loadServices = async () => {
      setLoading(true);
      
      try {
        const { data: servicesData, error } = await salonService?.getServices(filters);
        
        if (error) {
          console.error('Error loading services:', error);
          setServices([]);
          setFilteredServices([]);
        } else {
          setServices(servicesData || []);
          setFilteredServices(servicesData || []);
          
          // Update category counts
          if (servicesData && categories?.length > 0) {
            const updatedCategories = categories?.map(cat => ({
              ...cat,
              count: cat?.id === 'all' 
                ? servicesData?.length 
                : servicesData?.filter(s => s?.category === cat?.id)?.length
            }));
            setCategories(updatedCategories);
          }
        }
      } catch (error) {
        console.error('Error loading services:', error);
        setServices([]);
        setFilteredServices([]);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleCategoryChange = (categoryId) => {
    setFilters(prev => ({ ...prev, category: categoryId }));
  };

  const handleSearch = (query) => {
    setFilters(prev => ({ ...prev, search: query }));
  };

  const handleBookNow = (service) => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/auth/login';
      return;
    }
    
    console.log('Booking service:', service);
    // Navigate to booking page or show booking modal
    alert(`Booking ${service?.name} - Feature coming soon!`);
  };

  const handleBackToHome = () => {
    window.location.href = '/home-page';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole={userProfile?.role || 'customer'}
        isAuthenticated={!!user}
        currentRoute="/service-browser"
      />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Discover Our Services
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Browse our comprehensive range of professional salon and spa services. 
                Find the perfect treatment for your beauty and wellness needs.
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex justify-center mb-8">
              <SearchBar
                onSearch={handleSearch}
                suggestions={searchSuggestions}
              />
            </div>

            {/* Back to Home Button */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={handleBackToHome}
                iconName="ArrowLeft"
                iconPosition="left"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6">
            {/* Category Chips */}
            <CategoryChips
              categories={categories}
              activeCategory={filters?.category}
              onCategoryChange={handleCategoryChange}
            />

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-semibold text-foreground">
                  {filters?.category === 'all' ? 'All Services' :
                  categories?.find(c => c?.id === filters?.category)?.label}
                </h2>
                <span className="text-muted-foreground">
                  ({filteredServices?.length} services)
                </span>
              </div>

              {/* Mobile Filter Toggle */}
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  onClick={() => setIsFilterOpen(true)}
                  iconName="Filter"
                  iconPosition="left"
                >
                  Filters
                </Button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="flex gap-8">
              {/* Filter Panel */}
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                isOpen={isFilterOpen}
                onToggle={() => setIsFilterOpen(!isFilterOpen)}
                serviceCount={filteredServices?.length}
              />

              {/* Services Grid */}
              <div className="flex-1">
                <ServiceGrid
                  services={filteredServices}
                  loading={loading}
                  onBookNow={handleBookNow}
                />

                {/* Load More Button */}
                {!loading && filteredServices?.length > 0 && (
                  <div className="text-center mt-12">
                    <Button
                      variant="outline"
                      iconName="ChevronDown"
                      iconPosition="right"
                    >
                      Load More Services
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Components */}
      <FloatingChat />
      <AdminQuickActions
        userRole={userProfile?.role || 'customer'}
        isVisible={!!user}
      />
    </div>
  );
};

export default ServiceBrowser;