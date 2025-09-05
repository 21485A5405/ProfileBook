export interface Report {
  reportId: number;
  reason: string;
  timeStamp: string;
  reported: string; // Username of reported user
  by: string; // Username of reporting user
}

export interface ReportCreateDto {
  ReportedUserId: number;
  Reason: string;
}