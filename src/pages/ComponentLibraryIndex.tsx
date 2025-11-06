import React, { useState } from 'react';
import {
  Button,
  Input,
  Label,
  Link,
  Icon,
  Card,
  TextArea,
  Select,
  RadioButton,
  RadioGroup,
  FormField,
  LoginForm,
  InputGroup,
  SplitLayout,
  LoginPage,
  AppHeader,
  NavigationBar,
  Breadcrumb,
  ActionBar,
  Accordion,
  Table,
} from '../components';
import './ComponentLibraryIndex.css';

/**
 * Component Library Index Page
 * 
 * Displays all components in the Aurora component library with example usage.
 * This page serves as a reference and documentation for all available components.
 */
export const ComponentLibraryIndex: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [formFieldValue, setFormFieldValue] = useState('');
  const [formFieldError, setFormFieldError] = useState<string | undefined>();
  const [formFieldTouched, setFormFieldTouched] = useState(false);

  const handleLoginSubmit = async (credentials: { userId: string; password: string }) => {
    console.log('Login submitted:', credentials);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const handleForgotPassword = () => {
    console.log('Forgot password clicked');
    alert('Forgot password functionality would be implemented here');
  };

  const validateFormField = (value: string) => {
    if (!value || value.trim().length === 0) {
      return 'This field is required';
    }
    if (value.length < 3) {
      return 'Must be at least 3 characters';
    }
    return undefined;
  };

  const handleFormFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormFieldValue(value);
    if (formFieldTouched) {
      setFormFieldError(validateFormField(value));
    }
  };

  const handleFormFieldBlur = () => {
    setFormFieldTouched(true);
    setFormFieldError(validateFormField(formFieldValue));
  };

  return (
    <div className="component-library-index">
      <header className="component-library-index__header">
        <h1 className="component-library-index__title">Aurora Component Library</h1>
        <p className="component-library-index__subtitle">
          A comprehensive React component library with WCAG 2.2 Level AA compliance
        </p>
      </header>

      <main className="component-library-index__main">
        {/* Base Components Section */}
        <section className="component-library-index__section" id="base-components">
          <h2 className="component-library-index__section-title">Base Components</h2>
          <p className="component-library-index__section-description">
            Fundamental building blocks that can be used throughout the application
          </p>

          {/* Button Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Button</h3>
            <p className="component-library-index__component-description">
              Accessible button with multiple variants, sizes, and states.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Variants</h4>
                <div className="component-library-index__example-row">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="tertiary">Tertiary Button</Button>
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>Sizes</h4>
                <div className="component-library-index__example-row">
                  <Button size="small">Small</Button>
                  <Button size="medium">Medium</Button>
                  <Button size="large">Large</Button>
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>States</h4>
                <div className="component-library-index__example-row">
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button isLoading>Loading</Button>
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>Full Width</h4>
                <Button fullWidth>Full Width Button</Button>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Button variant="primary" size="medium" fullWidth>
  Sign In
</Button>`}</code>
              </pre>
            </div>
          </div>

          {/* Input Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Input</h3>
            <p className="component-library-index__component-description">
              Text input field with validation and error states.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Input</h4>
                <Input
                  type="text"
                  placeholder="Enter text here"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Input with Icon</h4>
                <Input
                  type="search"
                  placeholder="Search"
                  iconLeft={<Icon name="search" />}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Password Input</h4>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Error State</h4>
                <Input
                  type="text"
                  placeholder="This field has an error"
                  error="This field is required"
                  touched={true}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Disabled State</h4>
                <Input type="text" placeholder="Disabled input" disabled />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Input
  type="text"
  placeholder="Enter your email"
  error={errors.email}
  touched={touched.email}
/>

<Input
  type="search"
  placeholder="Search"
  iconLeft={<Icon name="search" />}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* Label Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Label</h3>
            <p className="component-library-index__component-description">
              Form label with required field indicator.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Optional Label</h4>
                <Label htmlFor="optional-input">Optional Field</Label>
                <Input id="optional-input" type="text" />
              </div>
              <div className="component-library-index__example-group">
                <h4>Required Label</h4>
                <Label htmlFor="required-input" required>
                  Required Field
                </Label>
                <Input id="required-input" type="text" />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Label htmlFor="email" required>
  Email Address
</Label>`}</code>
              </pre>
            </div>
          </div>

          {/* Link Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Link</h3>
            <p className="component-library-index__component-description">
              Accessible link component with proper navigation handling.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Default Link</h4>
                <Link href="#example">Example Link</Link>
              </div>
              <div className="component-library-index__example-group">
                <h4>External Link</h4>
                <Link href="https://example.com" external>
                  External Link (opens in new tab)
                </Link>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Link href="/forgot-password">
  Forget your password?
</Link>`}</code>
              </pre>
            </div>
          </div>

          {/* Icon Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Icon</h3>
            <p className="component-library-index__component-description">
              Generic icon component for displaying various icons throughout the application.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Available Icons</h4>
                <div className="component-library-index__example-row">
                  <Icon name="search" />
                  <Icon name="question" />
                  <Icon name="flag-uk" />
                  <Icon name="user" />
                  <Icon name="caret-down" />
                  <Icon name="logo" />
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>Sizes</h4>
                <div className="component-library-index__example-row">
                  <Icon name="search" size="small" />
                  <Icon name="search" size="medium" />
                  <Icon name="search" size="large" />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Icon name="search" size="medium" />
<Icon name="user" />
<Icon name="caret-down" size="small" />`}</code>
              </pre>
            </div>
          </div>

          {/* Card Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Card</h3>
            <p className="component-library-index__component-description">
              Container component for grouping related content with customizable border.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Card</h4>
                <Card title="Card Title">
                  Card content goes here
                </Card>
              </div>
              <div className="component-library-index__example-group">
                <h4>Card without Border</h4>
                <Card hasBorder={false}>
                  Card without border
                </Card>
              </div>
              <div className="component-library-index__example-group">
                <h4>Card Grid Example</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <Card>requires immediate attention</Card>
                  <Card>previous items worked on</Card>
                  <Card style={{ gridColumn: '1 / -1' }}>monitors</Card>
                  <Card style={{ gridColumn: '1 / -1' }}>reports</Card>
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Card title="Card Title">
  Card content
</Card>

<Card hasBorder={false}>
  Card without border
</Card>`}</code>
              </pre>
            </div>
          </div>

          {/* TextArea Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">TextArea</h3>
            <p className="component-library-index__component-description">
              Multi-line text input for longer content.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic TextArea</h4>
                <TextArea placeholder="Enter description" rows={4} />
              </div>
              <div className="component-library-index__example-group">
                <h4>TextArea with Error</h4>
                <TextArea
                  placeholder="This field has an error"
                  error="Description is required"
                  touched={true}
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<TextArea
  placeholder="Enter description"
  rows={4}
  error={errors.description}
  touched={touched.description}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* Select Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Select</h3>
            <p className="component-library-index__component-description">
              Dropdown select with options and optional calendar icon.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Select</h4>
                <Select
                  options={[
                    { value: 'option1', label: 'Option 1' },
                    { value: 'option2', label: 'Option 2' },
                    { value: 'option3', label: 'Option 3' },
                  ]}
                  placeholder="Select an option"
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Select with Calendar Icon</h4>
                <Select
                  options={[
                    { value: 'value1', label: 'Value 1' },
                    { value: 'value2', label: 'Value 2' },
                  ]}
                  iconRight={<Icon name="calendar" />}
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Select
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ]}
  iconRight={<Icon name="calendar" />}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* RadioButton and RadioGroup Components */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">RadioButton & RadioGroup</h3>
            <p className="component-library-index__component-description">
              Radio button components for single selection from a group.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>RadioGroup - Vertical</h4>
                <RadioGroup
                  name="example-radio"
                  options={[
                    { label: 'Sensitive', value: 'sensitive' },
                    { label: 'Disable manual creation', value: 'disable-manual' },
                    { label: 'Disable object creation', value: 'disable-object' },
                    { label: 'Allow concurrent editing', value: 'concurrent' },
                  ]}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>RadioGroup - Horizontal</h4>
                <RadioGroup
                  name="example-radio-horizontal"
                  options={[
                    { label: 'Option 1', value: 'opt1' },
                    { label: 'Option 2', value: 'opt2' },
                    { label: 'Option 3', value: 'opt3' },
                  ]}
                  direction="horizontal"
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<RadioGroup
  name="radio-group"
  options={[
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' },
  ]}
  value={selectedValue}
  onChange={handleChange}
/>`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Form Components Section */}
        <section className="component-library-index__section" id="form-components">
          <h2 className="component-library-index__section-title">Form Components</h2>
          <p className="component-library-index__section-description">
            Higher-level components for building forms
          </p>

          {/* FormField Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">FormField</h3>
            <p className="component-library-index__component-description">
              Combines Label and Input with proper accessibility.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic FormField</h4>
                <FormField
                  label="Email Address"
                  required
                  inputProps={{
                    type: 'email',
                    placeholder: 'Enter your email',
                    value: formFieldValue,
                    onChange: handleFormFieldChange,
                    onBlur: handleFormFieldBlur,
                  }}
                  error={formFieldError}
                  touched={formFieldTouched}
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>FormField with Error</h4>
                <FormField
                  label="User ID"
                  required
                  inputProps={{
                    type: 'text',
                    placeholder: 'Enter user ID',
                  }}
                  error="User ID is required"
                  touched={true}
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<FormField
  label="Email / User ID"
  required
  inputProps={{
    type: 'text',
    value: email,
    onChange: handleEmailChange,
  }}
  error={errors.email}
  touched={touched.email}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* LoginForm Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">LoginForm</h3>
            <p className="component-library-index__component-description">
              Complete login form with validation and error handling.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <div style={{ maxWidth: '400px', width: '100%' }}>
                  <LoginForm
                    onSubmit={handleLoginSubmit}
                    onForgotPassword={handleForgotPassword}
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<LoginForm
  onSubmit={handleLogin}
  isLoading={isLoading}
  error={loginError}
  onForgotPassword={handleForgotPassword}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* InputGroup Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">InputGroup</h3>
            <p className="component-library-index__component-description">
              Layout component for organizing form inputs in columns.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Two Column Layout</h4>
                <InputGroup
                  leftColumn={
                    <>
                      <FormField
                        label="ID"
                        inputProps={{ type: 'text', placeholder: 'Nnnnnnnn' }}
                      />
                      <FormField
                        label="Name"
                        inputProps={{ type: 'text', placeholder: 'input field' }}
                      />
                    </>
                  }
                  rightColumn={
                    <>
                      <FormField
                        label="Type"
                        inputProps={{ type: 'text', value: 'Document', readOnly: true }}
                      />
                      <FormField
                        label="Description"
                        inputProps={{ type: 'text', placeholder: 'input field' }}
                      />
                    </>
                  }
                />
              </div>
              <div className="component-library-index__example-group">
                <h4>Three Column Layout</h4>
                <InputGroup
                  variant="three-column"
                  leftColumn={
                    <FormField
                      label="Left Column"
                      inputProps={{ type: 'text', placeholder: 'Input 1' }}
                    />
                  }
                  middleColumn={
                    <FormField
                      label="Middle Column"
                      inputProps={{ type: 'text', placeholder: 'Input 2' }}
                    />
                  }
                  rightColumn={
                    <FormField
                      label="Right Column"
                      inputProps={{ type: 'text', placeholder: 'Input 3' }}
                    />
                  }
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<InputGroup
  leftColumn={<FormField label="ID" inputProps={{ type: 'text' }} />}
  rightColumn={<FormField label="Name" inputProps={{ type: 'text' }} />}
/>

<InputGroup
  variant="three-column"
  leftColumn={<FormField ... />}
  middleColumn={<FormField ... />}
  rightColumn={<FormField ... />}
/>`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Layout Components Section */}
        <section className="component-library-index__section" id="layout-components">
          <h2 className="component-library-index__section-title">Layout Components</h2>
          <p className="component-library-index__section-description">
            Components for page structure and layout
          </p>

          {/* SplitLayout Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">SplitLayout</h3>
            <p className="component-library-index__component-description">
              Two-column layout for split-screen designs.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <div style={{ height: '400px', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <SplitLayout
                    leftContent={
                      <div style={{ 
                        width: '100%', 
                        height: '100%', 
                        background: 'linear-gradient(180deg, #6b46c1 0%, #4c1d95 50%, #1e1b4b 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>
                        Left Section
                      </div>
                    }
                    rightContent={
                      <div style={{ 
                        padding: '2rem',
                        textAlign: 'center'
                      }}>
                        <h4>Right Section</h4>
                        <p>Content area for forms or other content</p>
                      </div>
                    }
                    leftWidth={40}
                    rightWidth={60}
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<SplitLayout
  leftContent={<div>Left section</div>}
  rightContent={<div>Right section</div>}
  leftWidth={40}
  rightWidth={60}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* LoginPage Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">LoginPage</h3>
            <p className="component-library-index__component-description">
              Complete login page with split layout and decorative background.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <div style={{ height: '600px', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <LoginPage
                    onSubmit={handleLoginSubmit}
                    onForgotPassword={handleForgotPassword}
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<LoginPage
  onSubmit={handleLogin}
  isLoading={isLoading}
  error={loginError}
  onForgotPassword={handleForgotPassword}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* AppHeader Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">AppHeader</h3>
            <p className="component-library-index__component-description">
              Main application header with logo, search, and action icons.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <AppHeader
                    searchValue=""
                    onSearchChange={(value) => console.log('Search:', value)}
                    onHelpClick={() => console.log('Help clicked')}
                    onLanguageSelect={() => console.log('Language selected')}
                    onUserProfileClick={() => console.log('User profile clicked')}
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<AppHeader
  appName="AURORA"
  searchValue={searchValue}
  onSearchChange={handleSearchChange}
  onHelpClick={handleHelpClick}
  onLanguageSelect={handleLanguageSelect}
  onUserProfileClick={handleUserProfileClick}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* NavigationBar Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">NavigationBar</h3>
            <p className="component-library-index__component-description">
              Secondary navigation bar below AppHeader with menu items and dropdown indicators.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <NavigationBar
                    navItems={[
                      { label: 'Solutions', hasDropdown: true },
                      { label: 'Configuration', hasDropdown: true },
                      { label: 'Actions', hasDropdown: true },
                      { label: 'Custom Code', hasDropdown: true },
                      { label: 'Monitoring', hasDropdown: true },
                      { label: 'Settings', hasDropdown: true },
                    ]}
                    onRecentlyUsedClick={() => console.log('Recently Used clicked')}
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<NavigationBar
  navItems={[
    { label: 'Solutions', hasDropdown: true },
    { label: 'Configuration', hasDropdown: true },
    { label: 'Actions', hasDropdown: true },
  ]}
  onRecentlyUsedClick={handleRecentlyUsedClick}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* Breadcrumb Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Breadcrumb</h3>
            <p className="component-library-index__component-description">
              Navigation breadcrumb trail showing current page location.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Breadcrumb</h4>
                <Breadcrumb
                  items={[
                    { label: 'Home', href: '#' },
                    { label: 'Configuration', href: '#' },
                    { label: 'Document Categories', href: '#' },
                    { label: 'Charts', href: '#' },
                    { label: 'Category' },
                  ]}
                />
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Breadcrumb
  items={[
    { label: 'Home', href: '/home' },
    { label: 'Configuration', href: '/config' },
    { label: 'Category' },
  ]}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* ActionBar Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">ActionBar</h3>
            <p className="component-library-index__component-description">
              Toolbar with action buttons and optional search input.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>ActionBar with Buttons</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', padding: '0.5rem' }}>
                  <ActionBar
                    actions={[
                      { label: 'New', onClick: () => console.log('New') },
                      { label: 'Edit', onClick: () => console.log('Edit') },
                      { label: 'Copy', onClick: () => console.log('Copy') },
                      { label: 'Delete', onClick: () => console.log('Delete') },
                      { label: 'Save', onClick: () => console.log('Save'), variant: 'primary' },
                      { label: 'Export', onClick: () => console.log('Export') },
                      { label: 'Print', onClick: () => console.log('Print') },
                      { label: 'Notes', onClick: () => console.log('Notes') },
                    ]}
                  />
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>ActionBar with Search</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', padding: '0.5rem' }}>
                  <ActionBar
                    actions={[
                      { label: 'New' },
                      { label: 'Edit' },
                      { label: 'Save', variant: 'primary' },
                    ]}
                    showSearch
                    searchPlaceholder="Search"
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<ActionBar
  actions={[
    { label: 'New', onClick: handleNew },
    { label: 'Edit', onClick: handleEdit },
    { label: 'Save', variant: 'primary', onClick: handleSave },
  ]}
  showSearch
  searchValue={searchValue}
  onSearchChange={handleSearchChange}
/>`}</code>
              </pre>
            </div>
          </div>

          {/* Accordion Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Accordion</h3>
            <p className="component-library-index__component-description">
              Collapsible section with expand/collapse functionality.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Accordion</h4>
                <div style={{ maxWidth: '600px' }}>
                  <Accordion title="1. Get Started" defaultExpanded variant="pink">
                    <p>This is the content of the Get Started section.</p>
                    <FormField
                      label="ID"
                      inputProps={{ type: 'text', placeholder: 'Nnnnnnnn' }}
                    />
                  </Accordion>
                  <Accordion title="2. Essentials" defaultExpanded variant="pink">
                    <p>This is the content of the Essentials section.</p>
                  </Accordion>
                  <Accordion title="Configuration: Properties">
                    <p>This section is collapsed by default.</p>
                  </Accordion>
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Accordion title="1. Get Started" defaultExpanded variant="pink">
  <FormField label="ID" inputProps={{ type: 'text' }} />
  <FormField label="Name" inputProps={{ type: 'text' }} />
</Accordion>

<Accordion title="Configuration: Properties">
  <p>Collapsed content</p>
</Accordion>`}</code>
              </pre>
            </div>
          </div>

          {/* Table Component */}
          <div className="component-library-index__component">
            <h3 className="component-library-index__component-title">Table</h3>
            <p className="component-library-index__component-description">
              Data grid component with sortable columns and customizable cell rendering.
            </p>
            <div className="component-library-index__component-example">
              <div className="component-library-index__example-group">
                <h4>Basic Table with Sortable Columns</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <Table
                    columns={[
                      { key: 'name', label: 'Name', sortable: true },
                      { key: 'description', label: 'Description', sortable: true },
                      { key: 'action', label: 'Action', sortable: true },
                      { key: 'active', label: 'Active', sortable: true, align: 'center' },
                      { key: 'status', label: 'Status', sortable: true },
                      { key: 'owner', label: 'Owner', sortable: true },
                      { key: 'lockedBy', label: 'Locked By', sortable: true },
                    ]}
                    data={[
                      {
                        name: 'Row',
                        description: 'Row',
                        action: 'Row',
                        active: 'Row',
                        status: 'Row',
                        owner: 'Row',
                        lockedBy: 'Row',
                      },
                      {
                        name: 'Row',
                        description: 'Row',
                        action: 'Row',
                        active: 'Row',
                        status: 'Row',
                        owner: 'Row',
                        lockedBy: 'Row',
                      },
                      {
                        name: 'Row',
                        description: 'Row',
                        action: 'Row',
                        active: 'Row',
                        status: 'Row',
                        owner: 'Row',
                        lockedBy: 'Row',
                      },
                    ]}
                    onSort={(columnKey, direction) => console.log('Sort:', columnKey, direction)}
                  />
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>Table with Custom Cell Rendering</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <Table
                    columns={[
                      { key: 'name', label: 'Name', sortable: true },
                      {
                        key: 'status',
                        label: 'Status',
                        sortable: true,
                        render: (value) => (
                          <span
                            style={{
                              padding: '0.25rem 0.5rem',
                              borderRadius: '4px',
                              backgroundColor: value === 'Active' ? '#d1fae5' : '#fee2e2',
                              color: value === 'Active' ? '#065f46' : '#991b1b',
                              fontSize: '0.875rem',
                            }}
                          >
                            {value}
                          </span>
                        ),
                      },
                      { key: 'date', label: 'Date', sortable: true },
                    ]}
                    data={[
                      { name: 'Item 1', status: 'Active', date: '2024-01-15' },
                      { name: 'Item 2', status: 'Inactive', date: '2024-01-16' },
                      { name: 'Item 3', status: 'Active', date: '2024-01-17' },
                    ]}
                  />
                </div>
              </div>
              <div className="component-library-index__example-group">
                <h4>Empty State</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <Table
                    columns={[
                      { key: 'name', label: 'Name', sortable: true },
                      { key: 'description', label: 'Description', sortable: true },
                    ]}
                    data={[]}
                    emptyMessage="No data available"
                  />
                </div>
              </div>
            </div>
            <div className="component-library-index__code-example">
              <pre>
                <code>{`<Table
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'description', label: 'Description', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
  ]}
  data={tableData}
  onSort={(columnKey, direction) => handleSort(columnKey, direction)}
  sortColumn={sortedColumn}
  sortDirection={sortDirection}
/>`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="component-library-index__navigation">
          <h3>Quick Navigation</h3>
          <ul>
            <li><a href="#base-components">Base Components</a></li>
            <li><a href="#form-components">Form Components</a></li>
            <li><a href="#layout-components">Layout Components</a></li>
          </ul>
        </nav>
      </main>
    </div>
  );
};

export default ComponentLibraryIndex;

