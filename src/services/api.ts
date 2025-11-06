/**
 * API Service Layer
 * 
 * This service handles all communication with the middleware layer following
 * the architecture defined in specs.md. All CRUD operations go through this
 * service which communicates with the Node.js middleware API gateway.
 * 
 * Architecture:
 * - Frontend → API Service → Middleware (Node.js) → .NET Core Backend → SQL Server
 * - All requests use /api/v1/ prefix following API versioning standards
 * - Includes authentication, error handling, and request/response transformation
 */

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  errors?: string[];
}

export interface ApiError {
  message: string;
  status: number;
  errors?: string[];
}

/**
 * Base API configuration
 * In production, this would come from environment variables
 */
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api/v1';
const API_TIMEOUT = 30000; // 30 seconds

/**
 * Get authentication token from storage
 */
const getAuthToken = (): string | null => {
  return localStorage.getItem('authToken');
};

/**
 * Get default headers for API requests
 */
const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

/**
 * Handle API response and errors
 */
const handleResponse = async <T>(response: Response): Promise<ApiResponse<T>> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const error: ApiError = {
      message: errorData.message || `HTTP error! status: ${response.status}`,
      status: response.status,
      errors: errorData.errors,
    };
    throw error;
  }

  const data = await response.json();
  return {
    data,
    status: response.status,
    message: data.message,
  };
};

/**
 * Make API request with timeout and error handling
 */
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getHeaders(),
        ...options.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return await handleResponse<T>(response);
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw {
        message: 'Request timeout',
        status: 408,
      } as ApiError;
    }
    throw {
      message: error instanceof Error ? error.message : 'Network error',
      status: 0,
    } as ApiError;
  }
};

/**
 * API Service - CRUD operations following middleware architecture
 */
export const apiService = {
  /**
   * GET - Retrieve data
   */
  get: <T>(endpoint: string): Promise<ApiResponse<T>> => {
    return apiRequest<T>(endpoint, {
      method: 'GET',
    });
  },

  /**
   * POST - Create new resource
   */
  post: <T>(endpoint: string, data: unknown): Promise<ApiResponse<T>> => {
    return apiRequest<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  /**
   * PUT - Update existing resource
   */
  put: <T>(endpoint: string, data: unknown): Promise<ApiResponse<T>> => {
    return apiRequest<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  /**
   * PATCH - Partial update
   */
  patch: <T>(endpoint: string, data: unknown): Promise<ApiResponse<T>> => {
    return apiRequest<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  /**
   * DELETE - Delete resource
   */
  delete: <T>(endpoint: string): Promise<ApiResponse<T>> => {
    return apiRequest<T>(endpoint, {
      method: 'DELETE',
    });
  },
};

/**
 * Configuration-specific API endpoints
 * Following the middleware architecture pattern: /api/v1/{resource}
 */
export const configurationApi = {
  /**
   * Get all configuration items
   */
  getAll: () => apiService.get<ConfigurationItem[]>('/configuration'),

  /**
   * Get configuration item by ID
   */
  getById: (id: string) => apiService.get<ConfigurationItem>(`/configuration/${id}`),

  /**
   * Create new configuration item
   */
  create: (item: CreateConfigurationItem) =>
    apiService.post<ConfigurationItem>('/configuration', item),

  /**
   * Update configuration item
   */
  update: (id: string, item: UpdateConfigurationItem) =>
    apiService.put<ConfigurationItem>(`/configuration/${id}`, item),

  /**
   * Delete configuration item
   */
  delete: (id: string) => apiService.delete<void>(`/configuration/${id}`),
};

/**
 * Type definitions for Configuration items
 */
export interface ConfigurationItem {
  id: string;
  name: string;
  type: string;
  description: string;
  sensitive: boolean;
  disableManualCreation: boolean;
  disableObjectCreation: boolean;
  allowConcurrentEditing: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateConfigurationItem {
  name: string;
  type: string;
  description?: string;
  sensitive?: boolean;
  disableManualCreation?: boolean;
  disableObjectCreation?: boolean;
  allowConcurrentEditing?: boolean;
}

export interface UpdateConfigurationItem extends Partial<CreateConfigurationItem> {
  id: string;
}

/**
 * SCR2-specific API endpoints
 * Following the middleware architecture pattern: /api/v1/{resource}
 */
export const scr2Api = {
  /**
   * Get all SCR2 items
   */
  getAll: () => apiService.get<SCR2Item[]>('/scr2'),

  /**
   * Get SCR2 item by ID
   */
  getById: (id: string) => apiService.get<SCR2Item>(`/scr2/${id}`),

  /**
   * Create new SCR2 item
   */
  create: (item: CreateSCR2Item) =>
    apiService.post<SCR2Item>('/scr2', item),

  /**
   * Update SCR2 item
   */
  update: (id: string, item: UpdateSCR2Item) =>
    apiService.put<SCR2Item>(`/scr2/${id}`, item),

  /**
   * Delete SCR2 item
   */
  delete: (id: string) => apiService.delete<void>(`/scr2/${id}`),
};

/**
 * Type definitions for SCR2 items
 */
export interface SCR2Item {
  id: string;
  name: string;
  description: string;
  status: string;
  owner: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  lockedBy?: string;
}

export interface CreateSCR2Item {
  name: string;
  description?: string;
  status?: string;
  owner?: string;
  category?: string;
  priority?: 'Low' | 'Medium' | 'High';
}

export interface UpdateSCR2Item extends Partial<CreateSCR2Item> {
  id: string;
}

