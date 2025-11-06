# POC_cursor

A proof of concept project created with Cursor.

## Getting Started

This project is a starting point for a POC using Cursor and Figma MCP. The application consists of 4 screens: 1.Login 2. Dashboard 3. SCR1 4. SCR2

### Development Setup

#### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher)

#### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The development server will start at `http://localhost:3000` and automatically open in your browser.

#### Login Credentials

For development and testing purposes, the application uses a **mock authentication system**. Any credentials that meet the validation requirements will be accepted.

**Validation Requirements:**
- **User ID**: At least 3 characters, maximum 255 characters. If the User ID contains "@", it must be a valid email format.
- **Password**: At least 8 characters, maximum 128 characters.

**Example Test Credentials:**

You can use any of the following combinations (or create your own that meet the requirements):

- **User ID**: `admin`  
  **Password**: `password123`

- **User ID**: `user@example.com`  
  **Password**: `testpassword`

- **User ID**: `testuser`  
  **Password**: `test1234`

**Note:** In production, the login will connect to the middleware API for AD/LDAP authentication as documented in the architecture. The current implementation simulates authentication with a 1-second delay and stores a demo token for development purposes.

#### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
POC_cursor/
├── README.md
└── ...
```

## Development

### Architecture Overview

This POC is a full-stack web application built with a modern three-tier architecture with integrated multi-layer security:

- **Frontend**: React.js with component-based architecture for building dynamic user interfaces
- **Middleware**: Node.js serving as the API gateway and business logic layer
- **Backend**: .NET Core for server-side processing and core business services
- **Database**: SQL Server Enterprise for data persistence and management
- **Security Layer**: Multi-layer security architecture ensuring global compliance
- **AI/MCP Integration Layer**: Strategic integration layer for AI services and MCP servers

**Visual Architecture Diagram**: See [architecture_diagram.html](architecture_diagram.html) for a visual representation of the architecture layers and their relationships. The diagram can be exported to PNG/JPG format using browser tools or screenshot functionality.

#### Middleware Architecture

The middleware layer is a critical component that requires comprehensive design and development. Key middleware architecture components include:

**1. API Gateway & Routing**
   
   **Purpose**: This layer serves as the single entry point for all client requests, providing centralized routing, request management, and API versioning. It acts as a reverse proxy that routes requests to appropriate backend services, manages load balancing, and handles service discovery. The gateway ensures that the frontend doesn't need to know about the internal service architecture, providing abstraction and decoupling between clients and services.

   - **Core Framework**: Express.js or Fastify for HTTP server
   - **Routing**: Express Router or Fastify routing with path-to-regexp
   - **Load Balancing**: Nginx, HAProxy, or cloud load balancers (AWS ELB, Azure Load Balancer)
   - **API Gateway Solutions**: Kong, AWS API Gateway, Azure API Management, or Traefik
   - **Service Discovery**: Consul, Eureka, or Kubernetes service discovery
   - **Request Transformation**: jsonwebtoken, express-json-body, body-parser
   - **API Versioning**: Custom middleware with semantic versioning (e.g., /api/v1/, /api/v2/)

**2. Integration & Orchestration Layer**
   
   **Purpose**: This layer handles the coordination and integration of multiple backend services and external systems. It orchestrates complex business workflows that require multiple service calls, aggregates data from various sources, and transforms data formats between different systems. It manages communication with .NET Core backend services, Active Directory/LDAP for authentication, AI services, and MCP servers, ensuring seamless data flow and service coordination.

   - **HTTP Client**: Axios (most popular), node-fetch, or got for REST API calls
   - **Service Orchestration**: Custom orchestration middleware or workflow engines (Camunda, Temporal)
   - **Data Transformation**: lodash, ramda, or jsonpath for data manipulation
   - **Active Directory Integration**: ldapjs, activedirectory, or node-sspi
   - **LDAP Integration**: ldapjs or passport-ldapauth
   - **GraphQL Integration**: Apollo Client or graphql-request (if needed)
   - **SOAP Integration**: soap or node-soap (if needed)
   - **Service Mesh**: Istio or Linkerd (for microservices architecture)

**3. Authentication & Authorization Middleware**
   
   **Purpose**: This layer is responsible for verifying user identity (authentication) and determining what resources and actions users can access (authorization). It validates tokens, manages sessions, integrates with enterprise authentication systems like Active Directory and LDAP, and enforces role-based and attribute-based access control policies. This ensures that only authenticated and authorized users can access protected resources and perform allowed actions.

   - **Authentication Framework**: Passport.js (most popular Node.js auth framework)
   - **JWT Tokens**: jsonwebtoken for token creation and jsonwebtoken or jwks-rsa for validation
   - **OAuth2/OIDC**: passport-oauth2, openid-client, or passport-openidconnect
   - **Session Management**: express-session with Redis store (connect-redis)
   - **AD/LDAP Integration**: passport-ldapauth, ldapjs, or activedirectory
   - **RBAC/ABAC**: casl, accesscontrol, or custom authorization middleware
   - **Token Refresh**: node-oauth2-server or custom refresh token implementation
   - **API Key Management**: Custom middleware or API key validation libraries

**4. Security & Protection Services**
   
   **Purpose**: This layer provides comprehensive security controls to protect the application from various threats and attacks. It implements rate limiting to prevent abuse and DDoS attacks, validates and sanitizes input to prevent injection attacks, manages CORS policies for cross-origin security, sets security headers, and protects against common web vulnerabilities like XSS and SQL injection. This layer acts as the first line of defense against malicious requests and ensures the security of the middleware layer.

   - **Rate Limiting**: express-rate-limit (most popular), express-slow-down, or rate-limiter-flexible
   - **Request Validation**: express-validator or joi (most popular validation libraries)
   - **Input Sanitization**: validator.js, sanitize-html, or dompurify
   - **CORS Management**: cors middleware (express-cors)
   - **Security Headers**: helmet (essential security headers middleware)
   - **DDoS Protection**: Cloudflare, AWS Shield, or Azure DDoS Protection (infrastructure level)
   - **API Key Validation**: Custom middleware with secure key storage
   - **Request Size Limits**: express body-parser with size limits
   - **XSS Protection**: helmet with xss filtering, validator.js
   - **SQL Injection Prevention**: Parameterized queries (built into ORMs), validator.js

**5. Caching & Performance Layer**
   
   **Purpose**: This layer optimizes application performance by reducing response times and backend load through intelligent caching strategies. It stores frequently accessed data and responses in memory or Redis, implements connection pooling to reuse database and service connections, compresses responses to reduce bandwidth, and deduplicates requests to prevent redundant processing. This layer significantly improves user experience by delivering faster responses and reducing infrastructure costs.

   - **Caching Layer**: Redis (redis or ioredis client), node-cache for in-memory caching
   - **Cache Management**: node-redis or ioredis for Redis operations
   - **Response Caching**: apicache, express-cache-controller, or custom caching middleware
   - **Connection Pooling**: Built into axios (HTTP/1.1 keep-alive) or custom pool management
   - **Response Compression**: compression middleware (express-compression)
   - **Request Deduplication**: Custom middleware or request-deduplication libraries
   - **Performance Monitoring**: clinic.js, autocannon, or artillery for load testing
   - **Database Connection Pooling**: For direct DB access: node-mssql (for SQL Server) with connection pooling

**6. Communication & Messaging**
   
   **Purpose**: This layer manages all communication patterns between the middleware and other services, supporting both synchronous and asynchronous messaging. It handles REST API calls for synchronous communication, implements message queues for asynchronous processing and event-driven architectures, provides WebSocket support for real-time features, and enables service-to-service communication through various protocols. This layer ensures reliable, scalable, and flexible communication across the application ecosystem.

   - **Synchronous REST**: Express.js/Fastify with Axios for HTTP requests
   - **Message Queues**: RabbitMQ (amqplib), Apache Kafka (kafkajs), Redis Pub/Sub (ioredis), or AWS SQS (aws-sdk)
   - **WebSocket**: Socket.io (most popular), ws, or uWebSockets.js for real-time communication
   - **Event-Driven**: EventEmitter (Node.js built-in), EventEmitter2, or RxJS for reactive patterns
   - **Message Transformation**: jsonpath, lodash, or custom transformation middleware
   - **Message Routing**: Custom routing logic or message queue routing features
   - **Service Bus**: Azure Service Bus (azure-sb), AWS SNS/SQS, or RabbitMQ
   - **gRPC**: @grpc/grpc-js (if using gRPC for inter-service communication)

**7. Logging & Monitoring Middleware**
   
   **Purpose**: This layer provides comprehensive observability into the application's behavior, performance, and health. It captures detailed logs of all requests and responses, tracks errors and exceptions, collects performance metrics, implements distributed tracing for request correlation across services, and integrates with monitoring systems for real-time alerts. This layer is essential for debugging, performance optimization, compliance auditing, and proactive issue detection.

   - **Logging Framework**: Winston (most popular), Pino (fastest), or Bunyan
   - **HTTP Request Logging**: Morgan (Express middleware), Pino-http
   - **Correlation IDs**: cls-rtracer, express-request-id, or correlation-id
   - **Error Tracking**: Sentry (sentry/node), Rollbar, or Bugsnag
   - **Performance Monitoring**: DataDog APM, New Relic, AppDynamics, or Elastic APM
   - **Metrics Collection**: Prometheus (prom-client), StatsD, or custom metrics
   - **Distributed Tracing**: OpenTelemetry, Jaeger, or Zipkin
   - **Log Aggregation**: ELK Stack (Elasticsearch, Logstash, Kibana), Splunk, or CloudWatch
   - **Health Checks**: express-healthcheck or custom health check endpoints
   - **Audit Logging**: Custom audit middleware with Winston or Pino

**8. Error Handling & Resilience**
   
   **Purpose**: This layer ensures the application remains stable and available even when backend services fail or encounter errors. It implements circuit breakers to prevent cascading failures, retry logic with exponential backoff for transient failures, graceful degradation with fallback mechanisms, and centralized error handling with proper error transformation. This layer is critical for maintaining high availability and providing a resilient system that can handle partial failures without complete service disruption.

   - **Error Handling**: express-async-errors, express-error-handler, or custom error middleware
   - **Circuit Breaker**: opossum, circuit-breaker-js, or brakes
   - **Retry Logic**: axios-retry, retry, or p-retry with exponential backoff
   - **Resilience Patterns**: Polly.js (feature-rich), @hapi/boom for HTTP errors
   - **Graceful Degradation**: Custom fallback middleware or circuit breaker with fallbacks
   - **Health Checks**: express-healthcheck, nestjs-terminus, or custom health endpoints
   - **Timeout Management**: express-timeout-handler, connect-timeout
   - **Bulkhead Pattern**: Custom implementation or connection pooling limits
   - **Rate Limiting with Backoff**: express-rate-limit with custom backoff strategies

**9. Configuration & Environment Management**
   
   **Purpose**: This layer manages application configuration, environment-specific settings, and sensitive credentials securely. It handles environment variable management, stores and retrieves configuration from various sources, manages feature flags for controlled feature rollouts, securely handles secrets and credentials, and supports dynamic configuration updates without requiring application restarts. This layer enables flexible deployment across different environments while maintaining security and operational efficiency.

   - **Environment Variables**: dotenv (most popular), dotenv-expand, or config
   - **Configuration Management**: node-config, nconf, or convict
   - **Feature Flags**: LaunchDarkly, Unleash, or custom feature flag service
   - **Secrets Management**: AWS Secrets Manager, Azure Key Vault, HashiCorp Vault, or dotenv for development
   - **Service Discovery**: Consul, Eureka, or Kubernetes ConfigMaps/Secrets
   - **Dynamic Config**: Consul, etcd, or Redis for dynamic configuration storage
   - **Configuration Validation**: joi, convict, or zod for config schema validation
   - **Environment Detection**: process.env with custom helpers or cross-env

**10. Development & Deployment Architecture**
   
   **Purpose**: This layer defines the foundational infrastructure and tools for developing, building, testing, and deploying the middleware application. It provides the core framework for building the application, process management for running applications in production, containerization for consistent deployment across environments, orchestration for managing containers at scale, CI/CD pipelines for automated testing and deployment, and deployment strategies for zero-downtime updates. This layer ensures the middleware can be developed efficiently and deployed reliably at scale.

   - **Core Framework**: Express.js (most popular), Fastify (high performance), or Koa (modern async/await)
   - **Process Management**: PM2 (production), nodemon (development), or forever
   - **Containerization**: Docker with Dockerfile and docker-compose
   - **Orchestration**: Kubernetes (k8s), Docker Swarm, or cloud-managed services (EKS, AKS, GKE)
   - **Build Tools**: TypeScript (tsc), Babel, or esbuild for compilation
   - **Package Management**: npm or yarn for dependency management
   - **CI/CD**: GitHub Actions, GitLab CI, Jenkins, CircleCI, or Azure DevOps
   - **Deployment Strategies**: Kubernetes deployments (blue-green, canary via Argo Rollouts or Flagger)
   - **Load Distribution**: Kubernetes Service, Nginx Ingress, or cloud load balancers
   - **Service Mesh**: Istio, Linkerd, or Consul Connect (for microservices)
   - **Testing**: Jest, Mocha, or Vitest for unit/integration tests; Supertest for API testing

### Technology Stack

- **Frontend Framework**: React.js
- **Runtime Environment**: Node.js
- **Middleware Framework**: Node.js (Express.js, Fastify, or Koa recommended)
- **Backend Framework**: .NET Core
- **Database**: SQL Server Enterprise
- **Caching Layer**: Redis (for middleware caching)
- **Message Queue**: RabbitMQ, Apache Kafka, or Azure Service Bus (if needed for async messaging)
- **API Gateway**: Custom Node.js gateway or integration with API gateway solutions
- **Development Tools**: Cursor IDE with Figma MCP integration

#### Middleware Development Gaps Identified

The following gaps were identified in the original Architecture Overview and have been addressed:

**Original Gaps:**
1. ❌ **No detailed middleware architecture** - Only high-level mention of "API gateway and business logic layer"
2. ❌ **Missing API gateway features** - No specification of routing, versioning, or transformation capabilities
3. ❌ **No integration patterns** - Lack of details on how middleware integrates with frontend, backend, and external services
4. ❌ **No caching strategy** - Missing middleware-level caching architecture
5. ❌ **No error handling patterns** - No mention of resilience patterns (circuit breakers, retries, fallbacks)
6. ❌ **Missing security middleware details** - No specific security controls at middleware layer
7. ❌ **No logging/monitoring strategy** - Missing middleware-specific observability
8. ❌ **No configuration management** - No details on environment and configuration handling
9. ❌ **Missing deployment architecture** - No scalability, containerization, or deployment strategy
10. ❌ **No framework selection guidance** - No recommendation for Node.js middleware frameworks

**Addressments:**
✅ Added comprehensive middleware architecture section with 10 key component areas
✅ Detailed API gateway features including routing, versioning, and transformation
✅ Specified integration patterns for backend services and external systems
✅ Added caching layer with Redis and caching strategies
✅ Documented error handling and resilience patterns
✅ Enhanced security middleware with specific protection services
✅ Added logging and monitoring middleware requirements
✅ Included configuration and environment management
✅ Specified deployment architecture and scalability considerations
✅ Provided framework selection guidance (Express.js, Fastify, Koa)

### Application Screens

The application consists of 4 main screens:
1. **Login** - User authentication screen that authenticates user credentials with either Microsoft Active Directory or LDAP server based on each customer's implementation
2. **Dashboard** - Main application dashboard
3. **SCR1** - Screen 1
4. **SCR2** - Screen 2

### Authentication

The Login screen supports flexible authentication methods:
- **Microsoft Active Directory** - Enterprise authentication via AD
- **LDAP Server** - Lightweight Directory Access Protocol authentication
- Authentication method is configurable per customer implementation

### Security Architecture

The application implements a comprehensive multi-layer security architecture designed to meet all global security standards and regulatory requirements:

#### Security Layers

1. **Network Security Layer**
   - Firewall protection and network segmentation
   - DDoS mitigation and intrusion detection/prevention systems (IDS/IPS)
   - Secure VPN and encrypted communication channels
   - Network traffic monitoring and anomaly detection

2. **Application Security Layer**
   - Input validation and sanitization
   - SQL injection prevention and parameterized queries
   - Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) protection
   - Secure coding practices and regular security code reviews
   - API security with rate limiting and throttling

3. **Authentication & Authorization Layer**
   - Multi-factor authentication (MFA) support
   - Role-based access control (RBAC) and attribute-based access control (ABAC)
   - Single Sign-On (SSO) integration
   - Session management and token-based authentication
   - Identity and access management (IAM) integration

4. **Data Security Layer**
   - Encryption at rest and in transit (TLS 1.3, AES-256)
   - Data masking and anonymization
   - Database encryption and secure key management
   - Data loss prevention (DLP) mechanisms
   - Secure backup and disaster recovery procedures

5. **Monitoring & Compliance Layer**
   - Security Information and Event Management (SIEM)
   - Real-time security monitoring and alerting
   - Audit logging and compliance reporting
   - Vulnerability scanning and penetration testing
   - Security incident response procedures

6. **AI/MCP Integration Security Layer**
   - Secure API gateways for AI service integration
   - Model Context Protocol (MCP) server security controls
   - AI service authentication and authorization
   - Data privacy controls for AI processing
   - Audit trails for AI/MCP interactions
   - Rate limiting and quota management for AI services

#### Global Security Standards Compliance

The security architecture is designed to comply with major global security standards and regulations:

- **ISO/IEC 27001** - Information Security Management System
- **SOC 2 Type II** - Security, availability, processing integrity, confidentiality, and privacy
- **GDPR** - General Data Protection Regulation (EU)
- **CCPA** - California Consumer Privacy Act
- **HIPAA** - Health Insurance Portability and Accountability Act (where applicable)
- **PCI DSS** - Payment Card Industry Data Security Standard (where applicable)
- **NIST Cybersecurity Framework** - Risk-based approach to cybersecurity
- **OWASP Top 10** - Protection against common web application vulnerabilities
- **FISMA** - Federal Information Security Management Act (where applicable)

#### AI/MCP Integration Layer

The application includes a dedicated integration layer for AI services and MCP (Model Context Protocol) servers, strategically implemented where it makes business sense:

**Business-Focused Integration Points:**
- **Intelligent Automation** - AI-powered workflow automation and decision support
- **Natural Language Processing** - Enhanced user interactions and content understanding
- **Predictive Analytics** - Business intelligence and forecasting capabilities
- **Intelligent Recommendations** - Personalized user experiences and suggestions
- **Document Processing** - AI-assisted document analysis and extraction
- **Design Integration** - Figma MCP integration for seamless design-to-code workflows

**Security Considerations:**
- All AI/MCP integrations are secured through the multi-layer security architecture
- Data privacy controls ensure compliance with global data protection regulations
- AI service interactions are logged and audited for compliance and security
- Rate limiting and access controls prevent abuse and ensure fair resource usage
- Encryption and secure communication protocols protect data in transit to AI services

### Accessibility Standards Compliance

The application adheres to all generally recognized design standards for accessibility, ensuring an inclusive user experience for all users, including those with disabilities:

#### Accessibility Standards & Regulations

The application is designed and developed to comply with major global accessibility standards and regulations:

- **WCAG 2.2 Level AA** - Web Content Accessibility Guidelines (W3C recommended standard)
- **Section 508** - Rehabilitation Act of 1973 (US Federal accessibility requirements)
- **EN 301 549** - European standard for ICT products and services accessibility
- **ADA Title III** - Americans with Disabilities Act (US accessibility requirements)
- **AODA** - Accessibility for Ontarians with Disabilities Act (Canada)
- **EU Web Accessibility Directive** - European Union accessibility requirements
- **JIS X 8341-3** - Japanese Industrial Standard for web content accessibility

#### Accessibility Design Principles

The application implements the following accessibility principles across all screens and components:

**1. Perceivable**
- Alternative text for all images and non-text content
- Captions and transcripts for audio and video content
- Sufficient color contrast ratios (minimum 4.5:1 for normal text, 3:1 for large text)
- Text alternatives for visual information
- Responsive design that works across different screen sizes and devices

**2. Operable**
- Keyboard navigation support for all functionality
- No keyboard traps or inaccessible focus indicators
- Sufficient time for users to read and interact with content
- No content that causes seizures or physical reactions
- Clear focus indicators and logical tab order

**3. Understandable**
- Clear and consistent navigation patterns
- Predictable functionality and user interface behavior
- Input assistance and error identification with clear error messages
- Plain language and clear instructions
- Consistent labeling and terminology

**4. Robust**
- Valid HTML markup and semantic HTML elements
- Proper use of ARIA (Accessible Rich Internet Applications) attributes
- Screen reader compatibility and testing
- Compatibility with assistive technologies
- Progressive enhancement approach

#### Technical Accessibility Features

**Frontend Implementation:**
- Semantic HTML5 elements (header, nav, main, article, section, footer)
- ARIA labels, roles, and properties where needed
- Keyboard navigation support throughout the application
- Skip navigation links for improved keyboard navigation
- Focus management and visible focus indicators
- Responsive design with mobile-first approach

**Component-Level Accessibility:**
- Accessible form controls with proper labels and error messages
- Accessible modal dialogs and overlays
- Accessible data tables with proper headers and captions
- Accessible navigation menus and breadcrumbs
- Accessible buttons and interactive elements

**Testing & Validation:**
- Automated accessibility testing with tools (axe, WAVE, Lighthouse)
- Manual testing with screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation testing
- Color contrast validation
- Regular accessibility audits and compliance checks

**User Experience Enhancements:**
- High contrast mode support
- Font size adjustment capabilities
- Reduced motion support for users with motion sensitivity
- Clear visual hierarchy and layout structure
- Consistent interaction patterns across all screens

