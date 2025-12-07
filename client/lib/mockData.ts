// Mock data for sports booking application

export interface Sport {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  price: number;
}

export interface Court {
  id: string;
  name: string;
  type: string;
}

export interface Arena {
  id: string;
  name: string;
  location: string;
  distance: number; // in km
  rating: number;
  courts: Court[];
}

export interface Availability {
  [date: string]: {
    [sportId: string]: {
      [arenaId: string]: TimeSlot[];
    };
  };
}

// Sample sports data
export const SPORTS: Sport[] = [
  {
    id: "basketball",
    name: "Basketball",
    icon: "Basketball",
    description: "Fast-paced team sport",
  },
  {
    id: "soccer",
    name: "Soccer",
    icon: "Goal",
    description: "The beautiful game",
  },
  {
    id: "tennis",
    name: "Tennis",
    icon: "Trophy",
    description: "Racket sport for skill",
  },
  {
    id: "volleyball",
    name: "Volleyball",
    icon: "VolleyballIcon",
    description: "Team net sport",
  },
  {
    id: "badminton",
    name: "Badminton",
    icon: "Zap",
    description: "Quick racket sport",
  },
  {
    id: "squash",
    name: "Squash",
    icon: "Flame",
    description: "High-intensity court game",
  },
];

// Sample arenas data
export const ARENAS: Arena[] = [
  {
    id: "arena-1",
    name: "Downtown Sports Complex",
    location: "123 Main St, City Center",
    distance: 0.5,
    rating: 4.8,
    courts: [
      { id: "court-1-1", name: "Court A", type: "Indoor" },
      { id: "court-1-2", name: "Court B", type: "Indoor" },
      { id: "court-1-3", name: "Court C", type: "Outdoor" },
    ],
  },
  {
    id: "arena-2",
    name: "Central Arena",
    location: "456 Park Ave, Downtown",
    distance: 1.2,
    rating: 4.6,
    courts: [
      { id: "court-2-1", name: "Court 1", type: "Indoor" },
      { id: "court-2-2", name: "Court 2", type: "Indoor" },
    ],
  },
  {
    id: "arena-3",
    name: "Riverside Sports Hub",
    location: "789 River Rd, North Side",
    distance: 2.1,
    rating: 4.5,
    courts: [
      { id: "court-3-1", name: "Hall A", type: "Indoor" },
      { id: "court-3-2", name: "Hall B", type: "Indoor" },
      { id: "court-3-3", name: "Field 1", type: "Outdoor" },
      { id: "court-3-4", name: "Field 2", type: "Outdoor" },
    ],
  },
  {
    id: "arena-4",
    name: "Elite Training Center",
    location: "321 Olympic Dr, West Side",
    distance: 3.5,
    rating: 4.7,
    courts: [
      { id: "court-4-1", name: "Premium Court", type: "Indoor" },
      { id: "court-4-2", name: "Standard Court", type: "Indoor" },
    ],
  },
  {
    id: "arena-5",
    name: "Community Recreation Center",
    location: "654 Community Ln, South End",
    distance: 1.8,
    rating: 4.3,
    courts: [
      { id: "court-5-1", name: "Court 1", type: "Indoor" },
      { id: "court-5-2", name: "Court 2", type: "Outdoor" },
    ],
  },
];

// Generate time slots for a given day
const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

  for (const hour of hours) {
    const startTime = `${hour.toString().padStart(2, "0")}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, "0")}:00`;

    // Randomly make some slots unavailable
    const available = Math.random() > 0.3;

    slots.push({
      id: `slot-${hour}`,
      startTime,
      endTime,
      available,
      price: 25 + Math.floor(Math.random() * 25),
    });
  }

  return slots;
};

// Generate availability for the next 30 days
export const generateAvailability = (): Availability => {
  const availability: Availability = {};
  const today = new Date();

  for (let daysOffset = 0; daysOffset < 30; daysOffset++) {
    const date = new Date(today);
    date.setDate(date.getDate() + daysOffset);
    const dateStr = date.toISOString().split("T")[0];

    availability[dateStr] = {};

    for (const sport of SPORTS) {
      availability[dateStr][sport.id] = {};

      for (const arena of ARENAS) {
        availability[dateStr][sport.id][arena.id] = generateTimeSlots();
      }
    }
  }

  return availability;
};

// Get availability for a specific date, sport, and arena
export const getAvailability = (
  availability: Availability,
  date: string,
  sportId: string,
  arenaId: string,
): TimeSlot[] => {
  return availability[date]?.[sportId]?.[arenaId] || [];
};

// Get available arenas for a date and sport
export const getAvailableArenas = (
  availability: Availability,
  date: string,
  sportId: string,
): Arena[] => {
  return ARENAS.filter((arena) => {
    const slots = availability[date]?.[sportId]?.[arena.id] || [];
    return slots.some((slot) => slot.available);
  });
};

// Mock booking history (for future use)
export interface Booking {
  id: string;
  userId: string;
  sportId: string;
  arenaId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
}
