export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  duration: string;
  iconName: string;
  category: 'hardware' | 'software' | 'maintenance' | 'recovery';
  longDescription: string;
}

export interface DiagnosticQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    nextQuestionId?: string; // If next, transition
    recommendation?: {
      title: string;
      description: string;
      estimatedCost: string;
      iconName: string;
    };
  }[];
}

export interface RepairTicket {
  id: string; // e.g., TS-1004
  customerName: string;
  deviceName: string;
  deviceType: 'desktop' | 'laptop' | 'mac' | 'console';
  issueDescription: string;
  status: 'received' | 'diagnosed' | 'repairing' | 'testing' | 'ready' | 'delivered';
  currentStep: number; // 0 to 5
  estimatedCost: number;
  costApproved: boolean; // Needs approval or approved
  createdAt: string;
  completedAt?: string;
  serviceType?: 'individual' | 'corporate';
  notes: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: Date;
}
