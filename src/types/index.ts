export interface User {
  id: string;
  email: string;
  name: string;
  trustScore?: number;
  totalSwaps?: number;
  completedSwaps?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfile {
  user: User;
  stats: {
    totalSwaps: number;
    acceptedSwaps: number;
    rejectedSwaps: number;
    pendingSwaps: number;
    successRate: number;
    totalEvents: number;
  };
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export enum EventStatus {
  BUSY = 'BUSY',
  SWAPPABLE = 'SWAPPABLE',
  SWAP_PENDING = 'SWAP_PENDING',
}

export interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  status: EventStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  googleCalendarId?: string | null;
  googleEventId?: string | null;
}

export enum SwapRequestStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

export interface SwapRequest {
  id: string;
  requesterId: string;
  receiverId: string;
  mySlotId: string;
  theirSlotId: string;
  status: SwapRequestStatus;
  createdAt: string;
  updatedAt: string;
  requester?: User;
  receiver?: User;
  mySlot?: Event;
  theirSlot?: Event;
}

export interface SwapRequestsResponse {
  incoming: SwapRequest[];
  outgoing: SwapRequest[];
}
