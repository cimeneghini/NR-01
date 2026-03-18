export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  employeeCount: number;
  adminEmail: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  companyId: string;
  name: string;
  email: string;
  department: string;
  role: string;
}

export interface AssessmentResult {
  id: string;
  employeeId: string;
  companyId: string;
  type: 'burnout' | 'hse-it' | 'leadership' | 'inventory';
  scores: Record<string, number>;
  overallRisk: RiskLevel;
  timestamp: string;
}

export interface ActionPlan {
  id: string;
  companyId: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  suggestedActions: string[];
  resources: {
    title: string;
    type: 'video' | 'article' | 'exercise';
    url: string;
  }[];
  createdAt: string;
}
