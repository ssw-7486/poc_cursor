import React, { useState, useEffect } from 'react';
import { AppHeader } from '../components/AppHeader';
import { NavigationBar } from '../components/NavigationBar';
import { Breadcrumb } from '../components/Breadcrumb';
import { ActionBar } from '../components/ActionBar';
import { Accordion } from '../components/Accordion';
import { FormField } from '../components/FormField';
import { Label } from '../components/Label';
import { InputGroup } from '../components/InputGroup';
import { Select } from '../components/Select';
import { RadioGroup } from '../components/RadioGroup';
import { Table } from '../components/Table';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { scr2Api, SCR2Item } from '../services/api';
import './SCR2.css';

/**
 * SCR2 Page (Category Configuration)
 * 
 * This is the fourth screen of the application, shown when selecting
 * Category from the Configuration menu. It provides CRUD operations
 * for category configuration items following the middleware architecture.
 * 
 * Features:
 * - Full CRUD operations via middleware API
 * - Form-based configuration editing with accordions
 * - Data table with sorting
 * - WCAG 2.2 Level AA compliant
 */
export const SCR2: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [tableData, setTableData] = useState<SCR2Item[]>([]);
  const [filteredData, setFilteredData] = useState<SCR2Item[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SCR2Item | null>(null);
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    objectNaming: 'EmptyName',
    type: 'Document',
    description: '',
    propertyStore: 'input field3',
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
          item.description?.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.status.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchValue, tableData]);

  /**
   * Load SCR2 items from middleware API
   */
  const loadData = async () => {
    setIsLoading(true);
    try {
      // Placeholder data matching the image
      const placeholderData: SCR2Item[] = [
        {
          id: '1',
          name: 'Category A',
          description: 'Primary category for document classification',
          status: 'Active',
          owner: 'John Smith',
          category: 'Document',
          priority: 'High',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-20T14:22:00Z',
          createdBy: 'admin',
          updatedBy: 'admin',
        },
        {
          id: '2',
          name: 'Category B',
          description: 'Secondary category for workflow management',
          status: 'Active',
          owner: 'Sarah Johnson',
          category: 'Workflow',
          priority: 'Medium',
          createdAt: '2024-01-10T09:15:00Z',
          updatedAt: '2024-01-18T16:45:00Z',
          createdBy: 'admin',
          updatedBy: 'user1',
        },
        {
          id: '3',
          name: 'Category C',
          description: 'Tertiary category for system configuration',
          status: 'Inactive',
          owner: 'Mike Davis',
          category: 'System',
          priority: 'Low',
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
      // const response = await scr2Api.getAll();
      // setTableData(response.data);
      // setFilteredData(response.data);
    } catch (error) {
      console.error('Error loading SCR2 data:', error);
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
      const aValue = a[columnKey as keyof SCR2Item];
      const bValue = b[columnKey as keyof SCR2Item];

      if (aValue === bValue) return 0;
      const comparison = aValue < bValue ? -1 : 1;
      return direction === 'asc' ? comparison : -comparison;
    });

    setFilteredData(sorted);
  };

  /**
   * Handle CRUD operations
   */
  const handleNew = () => {
    setSelectedItem(null);
    setFormData({
      id: '',
      name: '',
      objectNaming: 'EmptyName',
      type: 'Document',
      description: '',
      propertyStore: 'input field3',
      sensitive: false,
      disableManualCreation: false,
      disableObjectCreation: false,
      allowConcurrentEditing: false,
    });
  };

  const handleEdit = () => {
    if (selectedItem) {
      setFormData({
        id: selectedItem.id,
        name: selectedItem.name,
        objectNaming: 'EmptyName',
        type: selectedItem.category,
        description: selectedItem.description,
        propertyStore: 'input field3',
        sensitive: false,
        disableManualCreation: false,
        disableObjectCreation: false,
        allowConcurrentEditing: false,
      });
    }
  };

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

  const handleDelete = async () => {
    if (selectedItem && window.confirm('Are you sure you want to delete this item?')) {
      try {
        // await scr2Api.delete(selectedItem.id);
        await new Promise((resolve) => setTimeout(resolve, 500));
        await loadData();
        setSelectedItem(null);
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  const handleSave = async () => {
    try {
      if (formData.id) {
        // await scr2Api.update(formData.id, formData);
        await new Promise((resolve) => setTimeout(resolve, 500));
      } else {
        // await scr2Api.create(formData);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      await loadData();
      setSelectedItem(null);
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleCancel = () => {
    setSelectedItem(null);
    handleNew();
  };

  const handleExport = () => console.log('Export');
  const handlePrint = () => window.print();
  const handleNotes = () => console.log('Notes');

  const handleRowSelect = (item: SCR2Item) => {
    setSelectedItem(item);
    setFormData({
      id: item.id,
      name: item.name,
      objectNaming: 'EmptyName',
      type: item.category,
      description: item.description,
      propertyStore: 'input field3',
      sensitive: false,
      disableManualCreation: false,
      disableObjectCreation: false,
      allowConcurrentEditing: false,
    });
  };

  const handleNavItemClick = (label: string) => {
    console.log('Navigation item clicked:', label);
    if (label === 'Configuration') {
      window.location.hash = 'configuration';
    } else if (label === 'Dashboard' || label === 'Home') {
      window.location.hash = 'dashboard';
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
    { label: 'Document Categories', href: '#configuration', onClick: () => (window.location.hash = 'configuration') },
    { label: 'Charts', href: '#scr2', onClick: () => (window.location.hash = 'scr2') },
    { label: 'Category' },
  ];

  const actionBarActions = [
    { label: 'New', onClick: handleNew, disabled: isLoading },
    { label: 'Edit', onClick: handleEdit, disabled: !selectedItem || isLoading },
    { label: 'Copy', onClick: handleCopy, disabled: !selectedItem || isLoading },
    { label: 'Delete', onClick: handleDelete, disabled: !selectedItem || isLoading },
    { label: 'Save', onClick: handleSave, variant: 'tertiary' as const, disabled: isLoading },
    { label: 'Export', onClick: handleExport, disabled: isLoading },
    { label: 'Print', onClick: handlePrint, disabled: isLoading },
    { label: 'Notes', onClick: handleNotes, disabled: isLoading },
  ];

  // Prepare table columns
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
            className="aurora-scr2__table-row-link"
            onClick={() => handleRowSelect(originalItem as SCR2Item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleRowSelect(originalItem as SCR2Item);
              }
            }}
          >
            Row
          </button>
        );
      },
    },
    { key: 'description', label: 'Description', sortable: true },
    { key: 'action', label: 'Action', sortable: true },
    { key: 'active', label: 'Active', sortable: true, align: 'center' as const },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'owner', label: 'Owner', sortable: true },
    { key: 'lockedBy', label: 'Locked By', sortable: true },
  ];

  const tableRows = filteredData.map((item) => {
    const originalItem = tableData.find((d) => d.id === item.id) || item;
    return {
      ...item,
      _originalItem: originalItem,
      name: 'Row',
      description: 'Row',
      action: 'Row',
      active: 'Row',
      status: 'Row',
      owner: 'Row',
      lockedBy: 'Row',
    };
  });

  return (
    <div className="aurora-scr2">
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

      <main className="aurora-scr2__main">
        <div className="aurora-scr2__content">
          <Breadcrumb items={breadcrumbItems} />

          <ActionBar
            actions={actionBarActions}
            showSearch
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            searchPlaceholder="Search"
          />

          <div className="aurora-scr2__form-section">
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
                        placeholder: 'input field',
                      }}
                    />
                    <div className="aurora-form-field">
                      <Label htmlFor="object-naming">Object Naming</Label>
                      <Select
                        id="object-naming"
                        options={[
                          { value: 'EmptyName', label: 'EmptyName' },
                          { value: 'AutoName', label: 'AutoName' },
                          { value: 'ManualName', label: 'ManualName' },
                        ]}
                        value={formData.objectNaming}
                        onChange={(e) =>
                          setFormData({ ...formData, objectNaming: e.target.value })
                        }
                      />
                    </div>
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
                        placeholder: 'Document',
                      }}
                    />
                    <FormField
                      label="Description"
                      inputProps={{
                        type: 'text',
                        value: formData.description,
                        onChange: (e) =>
                          setFormData({ ...formData, description: e.target.value }),
                        placeholder: 'input field',
                      }}
                    />
                    <div className="aurora-form-field">
                      <Label htmlFor="property-store">Property Store</Label>
                      <Select
                        id="property-store"
                        options={[
                          { value: 'input field3', label: 'input field3' },
                          { value: 'Store1', label: 'Store 1' },
                          { value: 'Store2', label: 'Store 2' },
                        ]}
                        value={formData.propertyStore}
                        onChange={(e) =>
                          setFormData({ ...formData, propertyStore: e.target.value })
                        }
                        iconRight={<Icon name="calendar" />}
                      />
                    </div>
                  </>
                }
              />
              <div className="aurora-scr2__radio-group">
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
              </div>
            </Accordion>

            <Accordion title="Configuration: Properties">
              <p>Configuration properties would be displayed here.</p>
            </Accordion>

            <Accordion title="Configuration: Packages">
              <p>Package configuration would be displayed here.</p>
            </Accordion>

            <Accordion title="Configuration: Screens">
              <p>Screen configuration would be displayed here.</p>
            </Accordion>

            <Accordion title="Configuration: Object Events">
              <p>Object events configuration would be displayed here.</p>
            </Accordion>

            <Accordion title="Configuration: Event Handlers">
              <p>Event handlers configuration would be displayed here.</p>
            </Accordion>

            <Accordion title="Configuration: Procedures">
              <p>Procedures configuration would be displayed here.</p>
            </Accordion>
          </div>

          <div className="aurora-scr2__table-section">
            <Table
              columns={tableColumns}
              data={tableRows}
              onSort={handleSort}
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              emptyMessage="No records found"
            />
          </div>

          <div className="aurora-scr2__actions">
            <Button variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} disabled={isLoading}>
              Save
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SCR2;
