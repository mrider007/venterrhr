export interface User {
  id: number;
  email: string;
  username: string;
  type?: string;
  firstname?: string;
  lastname?: string;
}

export interface BusinessInfo {
  id: number;
  name: string;
  slug: string;
}

export type BusinessRole = "admin" | "moderator" | "employee";

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
  business: BusinessInfo;
  role: BusinessRole;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AcceptInvitePayload {
  token: string;
  password: string;
  departmentId?: number;
  displayHandle?: string;
}

export interface DepartmentInfo {
  id: number;
  name: string;
}

export interface BusinessProfile {
  id: number;
  email: string;
  username: string;
  businessId: number;
  businessRole: BusinessRole;
  displayHandle?: string;
  department?: DepartmentInfo;
  usage?: {
    callsUsedThisMonth: number;
    userLimit: number | null;
    subscriptionStatus: string;
  };
}

export interface AnalyticsOverview {
  activeMembers: number;
  activeMembersChange: number;
  sessionsUsed: number;
  sessionsLimit: number;
  averageHappiness: number;
  averageHappinessChange: number;
  isSuppressed: boolean;
}

export interface DepartmentAnalytics {
  departmentId: number;
  name: string;
  callsCount: number;
  averageHappiness: number | null;
  totalDurationMinutes: number;
}

export interface ConcernsAnalytics {
  sentiment: {
    positive: number;
    neutral: number;
    supportSeeking: number;
    distressed: number;
  };
  topConcerns: Array<{
    concern: string;
    percentage: number;
  }>;
}

export interface EngagementAnalytics {
  timeline?: Array<{ date: string; callsCount: number }>;
  hashtags?: Array<{ name: string; count: number }>;
  [key: string]: any;
}

export interface BusinessMember {
  id: number;
  businessId: number;
  userId: number;
  role: BusinessRole;
  status: string;
  joinedAt: string;
  user: User;
  department?: DepartmentInfo;
}

export interface CreateInvitePayload {
  email: string;
  role: BusinessRole;
  departmentId?: number;
}
