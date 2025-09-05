export interface Report {
  reportId: number;
  reportedUserId: number;
  reportingUserId: number;
  reportedUserName?: string;
  reportingUserName?: string;
  reason: string;
  timestamp: string;
}