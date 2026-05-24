export type SidebarTheme = 'light' | 'dark';

export type CustomerStage = 'Lead' | 'Hot Lead' | 'Active Customer';
export type TaskStatus = 'Open' | 'Waiting' | 'Done';
export type TaskPriority = 'High' | 'Medium' | 'Low';
export type ReplyTone = 'Friendly' | 'Formal' | 'Sales';

export interface CustomerProfile {
  id: string;
  name: string;
  company: string;
  phone: string;
  city: string;
  language: string;
  stage: CustomerStage;
  lastSeen: string;
}

export interface OutstandingBalance {
  amount: number;
  currency: 'INR';
  dueLabel: string;
  lastInvoiceLabel: string;
}

export interface NoteItem {
  id: string;
  text: string;
  createdAt: string;
  author: string;
}

export interface TaskItem {
  id: string;
  title: string;
  dueLabel: string;
  status: TaskStatus;
  priority: TaskPriority;
}

export interface ReplySuggestion {
  id: string;
  title: string;
  tone: ReplyTone;
  message: string;
}

export interface SidebarData {
  customer: CustomerProfile;
  outstanding: OutstandingBalance;
  notes: NoteItem[];
  tasks: TaskItem[];
  suggestions: ReplySuggestion[];
}

