export interface DefectItem {
  name: string;
  inspectionPlan: string;
  fixPlan: string;
  fixedDate?: string; // Actual date fix completed
  closedDate?: string; // Actual date defect closed/verified
  remark?: string;
  isDone?: boolean;
  totalDefects?: number;
  fixedDefects?: number;
}

export interface DefectCategory {
  id: number;
  title: string;
  items?: DefectItem[]; // Some categories have sub-items (floors)
  // For categories that are single items themselves (like "Fitness Room")
  singleItemData?: {
    inspectionPlan: string;
    fixPlan: string;
    fixedDate?: string;
    closedDate?: string;
    remark?: string;
    isDone?: boolean;
    totalDefects?: number;
    fixedDefects?: number;
  };
}

export interface AiAnalysisResult {
  summary: string;
  progress: number;
  criticalPath: string[];
}