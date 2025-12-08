/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Request type for creating a new resource
 */
export interface ResourceCreateRequest {
  name: string;
  type: string; // Resource type ID
  supportedSports: string[]; // Array of sport IDs
  availabilityStart: string; // "HH:00" format
  availabilityEnd: string; // "HH:00" format
  operatingDays: string[]; // Array of day names: ["monday", "tuesday", etc.]
  pricePerHour: number;
}

/**
 * Response type for resource creation
 */
export interface ResourceResponse {
  id: string;
  name: string;
  type: string;
  supportedSports: string[];
  availabilityStart: string;
  availabilityEnd: string;
  operatingDays: string[];
  pricePerHour: number;
  createdAt: string;
}
