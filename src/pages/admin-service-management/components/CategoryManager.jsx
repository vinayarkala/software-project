import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CategoryManager = ({ categories, onSaveCategory, onDeleteCategory, onUpdateCategory }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    color: '#8B5CF6',
    icon: 'Scissors',
    parentId: null
  });

  const iconOptions = [
    'Scissors', 'Sparkles', 'Heart', 'Star', 'Crown', 'Palette', 
    'Brush', 'Flower', 'Sun', 'Moon', 'Zap', 'Gift'
  ];

  const colorOptions = [
    '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', 
    '#EF4444', '#EC4899', '#6366F1', '#84CC16'
  ];

  const handleCreateCategory = () => {
    setIsCreating(true);
    setNewCategory({
      name: '',
      description: '',
      color: '#8B5CF6',
      icon: 'Scissors',
      parentId: null
    });
  };

  const handleSaveNewCategory = () => {
    if (newCategory?.name?.trim()) {
      onSaveCategory({
        ...newCategory,
        id: Date.now(),
        serviceCount: 0,
        createdAt: new Date()?.toISOString()
      });
      setIsCreating(false);
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category?.id);
    setNewCategory({
      name: category?.name,
      description: category?.description,
      color: category?.color,
      icon: category?.icon,
      parentId: category?.parentId
    });
  };

  const handleUpdateCategory = () => {
    if (newCategory?.name?.trim()) {
      onUpdateCategory(editingCategory, newCategory);
      setEditingCategory(null);
    }
  };

  const handleCancelEdit = () => {
    setIsCreating(false);
    setEditingCategory(null);
  };

  const getParentCategories = () => {
    return categories?.filter(cat => !cat?.parentId);
  };

  const getSubCategories = (parentId) => {
    return categories?.filter(cat => cat?.parentId === parentId);
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Category Management</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Organize your services into categories and subcategories
            </p>
          </div>
          <Button
            onClick={handleCreateCategory}
            iconName="Plus"
            iconPosition="left"
          >
            Add Category
          </Button>
        </div>
      </div>
      {/* Create/Edit Category Form */}
      {(isCreating || editingCategory) && (
        <div className="p-6 border-b border-border bg-muted/20">
          <h4 className="font-medium mb-4">
            {isCreating ? 'Create New Category' : 'Edit Category'}
          </h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input
                label="Category Name"
                value={newCategory?.name}
                onChange={(e) => setNewCategory(prev => ({ ...prev, name: e?.target?.value }))}
                placeholder="Enter category name"
                required
              />

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newCategory?.description}
                  onChange={(e) => setNewCategory(prev => ({ ...prev, description: e?.target?.value }))}
                  placeholder="Describe this category..."
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Parent Category</label>
                <select
                  value={newCategory?.parentId || ''}
                  onChange={(e) => setNewCategory(prev => ({ 
                    ...prev, 
                    parentId: e?.target?.value || null 
                  }))}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">None (Top Level)</option>
                  {getParentCategories()?.map(category => (
                    <option key={category?.id} value={category?.id}>
                      {category?.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Icon</label>
                <div className="grid grid-cols-6 gap-2">
                  {iconOptions?.map(iconName => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setNewCategory(prev => ({ ...prev, icon: iconName }))}
                      className={`w-10 h-10 rounded-md border-2 flex items-center justify-center transition-colors ${
                        newCategory?.icon === iconName 
                          ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
                      }`}
                    >
                      <Icon name={iconName} size={18} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Color</label>
                <div className="grid grid-cols-8 gap-2">
                  {colorOptions?.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewCategory(prev => ({ ...prev, color }))}
                      className={`w-8 h-8 rounded-md border-2 transition-all ${
                        newCategory?.color === color 
                          ? 'border-foreground scale-110' 
                          : 'border-border hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">Preview</p>
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${newCategory?.color}20` }}
                  >
                    <Icon 
                      name={newCategory?.icon} 
                      size={20} 
                      style={{ color: newCategory?.color }}
                    />
                  </div>
                  <div>
                    <div className="font-medium">{newCategory?.name || 'Category Name'}</div>
                    <div className="text-sm text-muted-foreground">
                      {newCategory?.description || 'Category description'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 mt-6">
            <Button variant="outline" onClick={handleCancelEdit}>
              Cancel
            </Button>
            <Button onClick={isCreating ? handleSaveNewCategory : handleUpdateCategory}>
              {isCreating ? 'Create Category' : 'Update Category'}
            </Button>
          </div>
        </div>
      )}
      {/* Categories List */}
      <div className="p-6">
        {categories?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="FolderOpen" size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h4 className="font-medium mb-2">No categories yet</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first category to organize your services
            </p>
            <Button onClick={handleCreateCategory} iconName="Plus">
              Create First Category
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {getParentCategories()?.map((category) => (
              <div key={category?.id} className="border border-border rounded-lg">
                {/* Parent Category */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${category?.color}20` }}
                    >
                      <Icon 
                        name={category?.icon} 
                        size={20} 
                        style={{ color: category?.color }}
                      />
                    </div>
                    <div>
                      <div className="font-medium">{category?.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {category?.description}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {category?.serviceCount} services
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditCategory(category)}
                      iconName="Edit"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteCategory(category?.id)}
                      iconName="Trash2"
                    />
                  </div>
                </div>

                {/* Subcategories */}
                {getSubCategories(category?.id)?.length > 0 && (
                  <div className="border-t border-border bg-muted/10">
                    {getSubCategories(category?.id)?.map((subCategory) => (
                      <div key={subCategory?.id} className="p-3 pl-12 flex items-center justify-between border-b border-border last:border-b-0">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-8 h-8 rounded-md flex items-center justify-center"
                            style={{ backgroundColor: `${subCategory?.color}20` }}
                          >
                            <Icon 
                              name={subCategory?.icon} 
                              size={16} 
                              style={{ color: subCategory?.color }}
                            />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{subCategory?.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {subCategory?.serviceCount} services
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditCategory(subCategory)}
                            iconName="Edit"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteCategory(subCategory?.id)}
                            iconName="Trash2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryManager;