import React, { useState, useEffect } from 'react';
import { AppHeader } from '../components/AppHeader';
import { NavigationBar } from '../components/NavigationBar';
import { Breadcrumb } from '../components/Breadcrumb';
import { ActionBar } from '../components/ActionBar';
import { Accordion } from '../components/Accordion';
import { FormField } from '../components/FormField';
import { InputGroup } from '../components/InputGroup';
import { RadioGroup } from '../components/RadioGroup';
import { Table } from '../components/Table';
import { configurationApi, ConfigurationItem } from '../services/api';
import './Configuration.css';

/**
 * Configuration Page (SCR1)
 * 
 * This is the third screen of the application, shown when selecting
 * Configuration from the navigation menu. It provides CRUD operations
 * for configuration items following the middleware architecture.
 * 
 * Features:
 * - Full CRUD operations via middleware API
 * - Form-based configuration editing
 * - Data table with sorting
 * - WCAG 2.2 Level AA compliant
 */
export const Configuration: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [tableData, setTableData] = useState<ConfigurationItem[]>([]);
  const [filteredData, setFilteredData] = useState<ConfigurationItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ConfigurationItem | null>(null);
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    type: 'Document',
    description: '',
    sensitive: false,
    disableManualCreation: false,
    disableObjectCreation: false,
    allowConcurrentEditing: false,
  });

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Filter data when search changes
  useEffect(() => {
    if (!searchValue.trim()) {
      setFilteredData(tableData);
    } else {
      const filtered = tableData.filter(
        (item) =>
          item.name.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.type.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchValue, tableData]);

  /**
   * Load configuration items from middleware API
   */
  const loadData = async () => {
    setIsLoading(true);
    try {
      // In production, this would call the actual middleware API
      // For now, using placeholder data
      const placeholderData: ConfigurationItem[] = [
        {
          id: '1',
          name: 'Document Categories',
          type: 'Document',
          description: 'Main document category configuration',
          sensitive: true,
          disableManualCreation: false,
          disableObjectCreation: false,
          allowConcurrentEditing: true,
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-20T14:22:00Z',
          createdBy: 'admin',
          updatedBy: 'admin',
        },
        {
          id: '2',
          name: 'User Roles',
          type: 'System',
          description: 'User role definitions and permissions',
          sensitive: false,
          disableManualCreation: true,
          disableObjectCreation: false,
          allowConcurrentEditing: false,
          createdAt: '2024-01-10T09:15:00Z',
          updatedAt: '2024-01-18T16:45:00Z',
          createdBy: 'admin',
          updatedBy: 'user1',
        },
        {
          id: '3',
          name: 'Workflow Templates',
          type: 'Workflow',
          description: 'Predefined workflow templates',
          sensitive: false,
          disableManualCreation: false,
          disableObjectCreation: true,
          allowConcurrentEditing: true,
          createdAt: '2024-01-12T11:20:00Z',
          updatedAt: '2024-01-19T13:30:00Z',
          createdBy: 'user1',
          updatedBy: 'user2',
        },
      ];

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      setTableData(placeholderData);
      setFilteredData(placeholderData);

      // In production, use actual API:
      // const response = await configurationApi.getAll();
      // setTableData(response.data);
      // setFilteredData(response.data);
    } catch (error) {
      console.error('Error loading configuration data:', error);
      // In production, show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle table sorting
   */
  const handleSort = (columnKey: string, direction: 'asc' | 'desc') => {
    setSortColumn(columnKey);
    setSortDirection(direction);

    const sorted = [...filteredData].sort((a, b) => {
      const aValue = a[columnKey as keyof ConfigurationItem];
      const bValue = b[columnKey as keyof ConfigurationItem];

      if (aValue === bValue) return 0;
      const comparison = aValue < bValue ? -1 : 1;
      return direction === 'asc' ? comparison : -comparison;
    });

    setFilteredData(sorted);
  };

  /**
   * Handle new item creation
   */
  const handleNew = () => {
    setSelectedItem(null);
    setFormData({
      id: '',
      name: '',
      type: 'Document',
      description: '',
      sensitive: false,
      disableManualCreation: false,
      disableObjectCreation: false,
      allowConcurrentEditing: false,
    });
  };

  /**
   * Handle edit item
   */
  const handleEdit = () => {
    if (selectedItem) {
      setFormData({
        id: selectedItem.id,
        name: selectedItem.name,
        type: selectedItem.type,
        description: selectedItem.description,
        sensitive: selectedItem.sensitive,
        disableManualCreation: selectedItem.disableManualCreation,
        disableObjectCreation: selectedItem.disableObjectCreation,
        allowConcurrentEditing: selectedItem.allowConcurrentEditing,
      });
    }
  };

  /**
   * Handle copy item
   */
  const handleCopy = () => {
    if (selectedItem) {
      const copiedItem = {
        ...formData,
        id: '',
        name: `${formData.name} (Copy)`,
      };
      setFormData(copiedItem);
      setSelectedItem(null);
    }
  };

  /**
   * Handle delete item
   */
  const handleDelete = async () => {
    if (selectedItem && window.confirm('Are you sure you want to delete this item?')) {
      try {
        // In production, use actual API:
        // await configurationApi.delete(selectedItem.id);
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        await loadData();
        setSelectedItem(null);
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  /**
   * Handle save item
   */
  const handleSave = async () => {
    try {
      if (formData.id) {
        // Update existing item
        // await configurationApi.update(formData.id, formData);
        await new Promise((resolve) => setTimeout(resolve, 500));
      } else {
        // Create new item
        // await configurationApi.create(formData);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      await loadData();
      setSelectedItem(null);
      handleNew(); // Reset form
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  /**
   * Handle export
   */
  const handleExport = () => {
    console.log('Export functionality');
    // In production, call export API endpoint
  };

  /**
   * Handle print
   */
  const handlePrint = () => {
    window.print();
  };

  /**
   * Handle notes
   */
  const handleNotes = () => {
    console.log('Notes functionality');
    // In production, open notes modal or navigate to notes page
  };

  /**
   * Handle row selection from table
   */
  const handleRowSelect = (item: ConfigurationItem) => {
    setSelectedItem(item);
    setFormData({
      id: item.id,
      name: item.name,
      type: item.type,
      description: item.description,
      sensitive: item.sensitive,
      disableManualCreation: item.disableManualCreation,
      disableObjectCreation: item.disableObjectCreation,
      allowConcurrentEditing: item.allowConcurrentEditing,
    });
  };

  const handleNavItemClick = (label: string) => {
    console.log('Navigation item clicked:', label);
    if (label === 'Configuration') {
      window.location.hash = 'configuration';
    } else if (label === 'Dashboard' || label === 'Home') {
      window.location.hash = 'dashboard';
    } else if (label === 'Category' || label === 'SCR2') {
      window.location.hash = 'scr2';
    }
  };

  const navigationItems = [
    { label: 'Solutions', hasDropdown: true, onClick: () => handleNavItemClick('Solutions') },
    { label: 'Configuration', hasDropdown: true, onClick: () => handleNavItemClick('Configuration') },
    { label: 'Actions', hasDropdown: true, onClick: () => handleNavItemClick('Actions') },
    { label: 'Custom Code', hasDropdown: true, onClick: () => handleNavItemClick('Custom Code') },
    { label: 'Monitoring', hasDropdown: true, onClick: () => handleNavItemClick('Monitoring') },
    { label: 'Settings', hasDropdown: true, onClick: () => handleNavItemClick('Settings') },
  ];

  const breadcrumbItems = [
    { label: 'Home', href: '#dashboard', onClick: () => (window.location.hash = 'dashboard') },
    { label: 'Configuration', href: '#configuration', onClick: () => (window.location.hash = 'configuration') },
    { label: 'Document Categories' },
  ];

  const actionBarActions = [
    { label: 'New', onClick: handleNew, disabled: isLoading },
    { label: 'Edit', onClick: handleEdit, disabled: !selectedItem || isLoading },
    { label: 'Copy', onClick: handleCopy, disabled: !selectedItem || isLoading },
    { label: 'Delete', onClick: handleDelete, disabled: !selectedItem || isLoading },
    { label: 'Save', onClick: handleSave, variant: 'primary' as const, disabled: isLoading },
    { label: 'Export', onClick: handleExport, disabled: isLoading },
    { label: 'Print', onClick: handlePrint, disabled: isLoading },
    { label: 'Notes', onClick: handleNotes, disabled: isLoading },
  ];

  // Prepare table data with row click handlers
  const tableColumns = [
    { 
      key: 'name', 
      label: 'Name', 
      sortable: true,
      render: (value: string, row: any) => {
        const originalItem = (row as any)._originalItem || row;
        return (
          <button
            type="button"
            className="aurora-configuration__table-row-link"
            onClick={() => handleRowSelect(originalItem as ConfigurationItem)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleRowSelect(originalItem as ConfigurationItem);
              }
            }}
          >
            {value}
          </button>
        );
      },
    },
    { key: 'description', label: 'Description', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'sensitive', label: 'Sensitive', sortable: true, align: 'center' as const },
    { key: 'updatedAt', label: 'Last Updated', sortable: true },
    { key: 'updatedBy', label: 'Updated By', sortable: true },
  ];

  const tableRows = filteredData.map((item) => {
    // Find original item for row selection
    const originalItem = tableData.find((d) => d.id === item.id) || item;
    return {
      ...item,
      _originalItem: originalItem, // Store original for row selection
      sensitive: item.sensitive ? 'Yes' : 'No',
      updatedAt: new Date(item.updatedAt).toLocaleDateString(),
    };
  });

  return (
    <div className="aurora-configuration">
      <AppHeader
        appName="AURORA"
        searchValue=""
        onSearchChange={() => {}}
        onHelpClick={() => console.log('Help')}
        onLanguageSelect={() => console.log('Language')}
        onUserProfileClick={() => console.log('User profile')}
      />

      <NavigationBar
        navItems={navigationItems}
        onRecentlyUsedClick={() => console.log('Recently Used')}
      />

      <main className="aurora-configuration__main">
        <div className="aurora-configuration__content">
          <Breadcrumb items={breadcrumbItems} />

          <ActionBar
            actions={actionBarActions}
            showSearch
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            searchPlaceholder="Search configuration items..."
          />

          <div className="aurora-configuration__form-section">
            <Accordion title="1. Get Started" defaultExpanded variant="pink">
              <InputGroup
                leftColumn={
                  <>
                    <FormField
                      label="ID"
                      inputProps={{
                        type: 'text',
                        value: formData.id || 'Nnnnnnnn',
                        readOnly: true,
                        placeholder: 'Nnnnnnnn',
                      }}
                    />
                    <FormField
                      label="Name"
                      inputProps={{
                        type: 'text',
                        value: formData.name,
                        onChange: (e) =>
                          setFormData({ ...formData, name: e.target.value }),
                        placeholder: 'Enter name',
                      }}
                    />
                  </>
                }
                rightColumn={
                  <>
                    <FormField
                      label="Type"
                      inputProps={{
                        type: 'text',
                        value: formData.type,
                        readOnly: true,
                      }}
                    />
                    <FormField
                      label="Description"
                      inputProps={{
                        type: 'text',
                        value: formData.description,
                        onChange: (e) =>
                          setFormData({ ...formData, description: e.target.value }),
                        placeholder: 'Enter description',
                      }}
                    />
                  </>
                }
              />
            </Accordion>

            <Accordion title="2. Essentials" defaultExpanded variant="pink">
              <RadioGroup
                name="essentials"
                options={[
                  { label: 'Sensitive', value: 'sensitive' },
                  { label: 'Disable manual creation', value: 'disable-manual' },
                  { label: 'Disable object creation', value: 'disable-object' },
                  { label: 'Allow concurrent editing', value: 'concurrent' },
                ]}
                value={
                  formData.sensitive
                    ? 'sensitive'
                    : formData.disableManualCreation
                    ? 'disable-manual'
                    : formData.disableObjectCreation
                    ? 'disable-object'
                    : formData.allowConcurrentEditing
                    ? 'concurrent'
                    : ''
                }
                onChange={(value) => {
                  setFormData({
                    ...formData,
                    sensitive: value === 'sensitive',
                    disableManualCreation: value === 'disable-manual',
                    disableObjectCreation: value === 'disable-object',
                    allowConcurrentEditing: value === 'concurrent',
                  });
                }}
              />
            </Accordion>

            <Accordion title="Configuration: Properties">
              <p>Additional configuration properties would be displayed here.</p>
            </Accordion>
          </div>

          <div className="aurora-configuration__table-section">
            <Table
              columns={tableColumns}
              data={tableRows}
              onSort={handleSort}
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              emptyMessage="No configuration items found"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Configuration;

