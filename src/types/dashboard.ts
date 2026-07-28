import {
  AnalyticsOverview,
  DepartmentAnalytics,
  ConcernsAnalytics,
  EngagementAnalytics,
} from "./auth";

export interface SentimentPieItem {
  name: string;
  value: number;
  color: string;
}

export interface TrendItem {
  month: string;
  score: number;
  sessions: number;
}
