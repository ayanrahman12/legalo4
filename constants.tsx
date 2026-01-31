
import React from 'react';
import { 
  Home, LayoutGrid, Bell, FolderOpen, PieChart, 
  User, Database, Settings, ShieldCheck, FileText, 
  Link as LinkIcon, CheckCircle2, Zap, BrainCircuit,
  Hammer, ClipboardList, Boxes, Landmark, HelpCircle,
  FileSearch, History, AlertTriangle, FileBarChart, ShieldAlert,
  Scale, Network, ArrowLeftRight, Shield
} from 'lucide-react';
import { MainModule } from './types';

export const APP_NAME = "LegaloAI";

export const MAIN_MODULES: MainModule[] = [
  {
    id: 'dpdp-compliance',
    title: 'DPDP COMPLIANCE',
    sections: [
      { id: 'dpdp-sections', title: 'DPDP Sections', icon: 'FileText' },
      { id: 'dpdp-citations', title: 'DPDP Citations', icon: 'Scale' },
      { id: 'dpdp-obligations', title: 'DPDP Obligations', icon: 'Shield' },
      { id: 'dpdp-nodes', title: 'DPDP Obligation Nodes', icon: 'Network' },
      { id: 'dpdp-assertion', title: 'DPDP Assertion Policy', icon: 'ShieldCheck' },
      { id: 'dpdp-mapping', title: 'Obligation ↔ Citation Mapping', icon: 'ArrowLeftRight' }
    ]
  },
  {
    id: 'master',
    title: 'MASTER & SETUP',
    sections: [
      { id: 'orgs', title: 'Organizations', icon: 'Landmark' },
      { id: 'dpdp-sections-master', title: 'DPDP Sections', icon: 'FileText' },
      { id: 'users', title: 'Users', icon: 'User' },
      { id: 'memberships', title: 'Organization Memberships', icon: 'Boxes' }
    ]
  },
  {
    id: 'entities',
    title: 'LEGAL ENTITIES',
    sections: [
      { id: 'companies', title: 'Companies', icon: 'Landmark' },
      { id: 'profiles', title: 'Company Profiles', icon: 'FileSearch' },
      { id: 'subsidiaries', title: 'Subsidiaries & Units', icon: 'Boxes' }
    ]
  },
  {
    id: 'applicability',
    title: 'APPLICABILITY & SCOPE',
    sections: [
      { id: 'questions', title: 'Applicability Questions', icon: 'HelpCircle' },
      { id: 'answers', title: 'Applicability Answers', icon: 'CheckCircle2' },
      { id: 'exemptions', title: 'Exemption Registry', icon: 'ShieldAlert' }
    ]
  },
  {
    id: 'obligations',
    title: 'COMPLIANCE & OBLIGATIONS',
    sections: [
      { id: 'obligations-list', title: 'Obligations', icon: 'ShieldCheck' },
      { id: 'company-obligations', title: 'Company Obligations', icon: 'ClipboardList' },
      { id: 'mapping', title: 'Regulation Mapping', icon: 'LinkIcon' }
    ]
  },
  {
    id: 'workflow',
    title: 'WORKFLOW & TASKS',
    sections: [
      { id: 'templates', title: 'Task Templates', icon: 'ClipboardList' },
      { id: 'tasks', title: 'Workflow Tasks', icon: 'LinkIcon' },
      { id: 'status-events', title: 'Task Status Events', icon: 'History' }
    ]
  },
  {
    id: 'evidence',
    title: 'EVIDENCE MANAGEMENT',
    sections: [
      { id: 'evidence-objects', title: 'Evidence Objects', icon: 'FileText' },
      { id: 'evidence-links', title: 'Evidence Links', icon: 'LinkIcon' },
      { id: 'evidence-approval', title: 'Evidence Approval Events', icon: 'CheckCircle2' }
    ]
  },
  {
    id: 'citations',
    title: 'CITATIONS & ENFORCEMENT',
    sections: [
      { id: 'policies', title: 'Citation Enforcement Policies', icon: 'Hammer' },
      { id: 'logs', title: 'Citation Validation Logs', icon: 'FileSearch' },
      { id: 'penalties', title: 'Penalty Assessment', icon: 'AlertTriangle' }
    ]
  },
  {
    id: 'reporting',
    title: 'REPORTING & AUDITS',
    sections: [
      { id: 'project-reports', title: 'Project Reports', icon: 'FileBarChart' },
      { id: 'audit-trail', title: 'System Audit Trail', icon: 'History' },
      { id: 'analytics-v2', title: 'Intelligence Analytics', icon: 'PieChart' }
    ]
  }
];

export const SIDEBAR_LINKS = [
  { icon: <Home size={20} />, label: 'Home', id: 'home' },
  { icon: <LayoutGrid size={20} />, label: 'Project Overview', id: 'project' },
  { icon: <Bell size={20} />, label: 'Notifications', id: 'notifications' },
  { icon: <FolderOpen size={20} />, label: 'File Manager', id: 'files' },
  { icon: <PieChart size={20} />, label: 'Analytics Dashboard', id: 'analytics' },
  { icon: <User size={20} />, label: 'My Profile', id: 'profile' },
  { icon: <Database size={20} />, label: 'Platform Management', id: 'platform' },
  { icon: <Settings size={20} />, label: 'System Settings', id: 'settings' },
];

export const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'CRITICAL EVIDENCE GAP', timestamp: 'JUST NOW', type: 'alert', description: 'Org: Reliance Infra - Sec 8' },
  { id: '2', title: 'NEW AUDIT PACK V2', timestamp: '14 MIN AGO', type: 'update', description: 'SDF Mandatory Requirements' },
  { id: '3', title: 'ACCESS PATTERN ALERT', timestamp: '2 HR AGO', type: 'alert', description: 'Suspicious Auditor Activity' },
  { id: '4', title: 'WORKFLOW DELAY', timestamp: '5 HR AGO', type: 'task', description: 'Task #142: Compliance Review' }
];
