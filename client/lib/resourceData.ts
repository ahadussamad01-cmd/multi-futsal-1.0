// Resource management data models and utilities

import { Sport } from "./mockData";

export interface ResourceType {
  id: string;
  name: string;
  icon: string;
  description: string;
  defaultSports: string[]; // Sport IDs that can be played on this resource type
}

export interface Resource {
  id: string;
  name: string;
  type: string; // ResourceType ID
  supportedSports: string[]; // Selected sport IDs
  availabilityStart: string; // "08:00" format
  availabilityEnd: string; // "22:00" format
  operatingDays: string[]; // ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
  pricePerHour: number;
  createdAt: string;
}

export const RESOURCE_TYPES: ResourceType[] = [
  {
    id: "indoor-court",
    name: "Indoor Court",
    icon: "Target",
    description: "Multi-sport indoor court",
    defaultSports: ["cricket", "futsal", "badminton", "tennis", "squash"],
  },
  {
    id: "snooker-table",
    name: "Snooker Table",
    icon: "Zap",
    description: "Professional snooker table",
    defaultSports: ["snooker"],
  },
  {
    id: "pool-table",
    name: "Pool Table",
    icon: "Activity",
    description: "Standard billiards/pool table",
    defaultSports: ["pool"],
  },
  {
    id: "badminton-court",
    name: "Badminton Court",
    icon: "Zap",
    description: "Dedicated badminton court",
    defaultSports: ["badminton", "tennis"],
  },
  {
    id: "tennis-court",
    name: "Tennis Court",
    icon: "Trophy",
    description: "Professional tennis court",
    defaultSports: ["tennis", "badminton"],
  },
  {
    id: "basketball-court",
    name: "Basketball Court",
    icon: "Activity",
    description: "Full basketball court",
    defaultSports: ["basketball", "volleyball"],
  },
  {
    id: "multipurpose-court",
    name: "Multi-purpose Court",
    icon: "Goal",
    description: "Supports multiple sports",
    defaultSports: [
      "basketball",
      "soccer",
      "tennis",
      "volleyball",
      "badminton",
      "squash",
      "cricket",
      "futsal",
    ],
  },
];

// Get sports compatible with a resource type
export const getSportsForResourceType = (
  resourceTypeId: string,
  allSports: Sport[],
): Sport[] => {
  const resourceType = RESOURCE_TYPES.find((rt) => rt.id === resourceTypeId);
  if (!resourceType) return [];

  return allSports.filter((sport) =>
    resourceType.defaultSports.includes(sport.id),
  );
};

// Generate a unique ID for a new resource
export const generateResourceId = (): string => {
  return `resource-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Get resource type by ID
export const getResourceType = (typeId: string): ResourceType | undefined => {
  return RESOURCE_TYPES.find((rt) => rt.id === typeId);
};

// Validate resource data
export const validateResource = (resource: Partial<Resource>): boolean => {
  return (
    !!resource.type &&
    !!resource.supportedSports &&
    resource.supportedSports.length > 0 &&
    !!resource.availabilityStart &&
    !!resource.availabilityEnd &&
    !!resource.operatingDays &&
    resource.operatingDays.length > 0 &&
    !!resource.pricePerHour &&
    resource.pricePerHour > 0
  );
};
