import type { SidebarData } from './types';

export const initialSidebarData: SidebarData = {
  customer: {
    id: 'cust-rahul-enterprises',
    name: 'Rahul Sharma',
    company: 'Rahul Enterprises',
    phone: '+91 98765 43210',
    city: 'Jaipur',
    language: 'Hinglish',
    stage: 'Hot Lead',
    lastSeen: '2 mins ago',
  },
  outstanding: {
    amount: 24860,
    currency: 'INR',
    dueLabel: 'Due in 3 days',
    lastInvoiceLabel: 'Invoice #INV-2041',
  },
  notes: [
    {
      id: 'note-1',
      text: 'Fees ka reminder WhatsApp par bhejna hai. Call pe friendly tone use karo.',
      createdAt: 'Today, 10:20 AM',
      author: 'Sudarshan AI',
    },
    {
      id: 'note-2',
      text: 'Customer ne bola budget next week clear hoga. Follow-up zaroor karna.',
      createdAt: 'Yesterday, 6:10 PM',
      author: 'Priya',
    },
  ],
  tasks: [
    {
      id: 'task-1',
      title: 'Follow-up message bhejo',
      dueLabel: 'Today',
      status: 'Open',
      priority: 'High',
    },
    {
      id: 'task-2',
      title: 'Invoice draft prepare karo',
      dueLabel: 'Tomorrow',
      status: 'Waiting',
      priority: 'Medium',
    },
  ],
  suggestions: [
    {
      id: 'suggestion-1',
      title: 'Friendly follow-up',
      tone: 'Friendly',
      message: 'Hi Rahul ji, aapka account update kar diya hai. Agar aap ready ho to main invoice bhej deta hoon.',
    },
    {
      id: 'suggestion-2',
      title: 'Payment nudge',
      tone: 'Sales',
      message: 'Sir, aapke outstanding payment ke liye ek chhota reminder bhej raha hoon. Aaj payment settle karenge to mujhe bata dijiyega.',
    },
    {
      id: 'suggestion-3',
      title: 'Formal closing',
      tone: 'Formal',
      message: 'Namaste, payment due date pass hone se pehle kindly payment complete kar dijiye. Main invoice turant share kar sakta hoon.',
    },
  ],
};

