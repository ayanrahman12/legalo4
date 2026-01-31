
export enum SystemRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  COMPLIANCE_OFFICER = 'COMPLIANCE_OFFICER',
  AUDITOR = 'AUDITOR',
  VIEWER = 'VIEWER'
}

export interface User {
  id: string;
  email: string;
  role: SystemRole;
  name: string;
  avatar: string;
}

export interface ComplianceStats {
  index: number;
  totalSections: number;
  registeredOrgs: number;
  activeTasks: number;
}

export interface ModuleSection {
  id: string;
  title: string;
  icon: string;
  description?: string;
}

export interface MainModule {
  id: string;
  title: string;
  sections: ModuleSection[];
}

export interface Notification {
  id: string;
  title: string;
  timestamp: string;
  type: 'alert' | 'update' | 'task';
  description: string;
}
