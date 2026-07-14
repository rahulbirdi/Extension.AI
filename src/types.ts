export interface User {
  name: string;
  email: string;
  loggedIn: boolean;
  tier: "Free" | "Pro Builder";
  photoURL?: string;
  uid?: string;
}

export interface ExtensionFile {
  path: string;
  content: string;
}

export interface ExtensionRevision {
  id: string;
  timestamp: string;
  prompt: string;
  files: ExtensionFile[];
  name: string;
  description: string;
}

export interface ExtensionProject {
  id: string;
  name: string;
  description: string;
  prompt: string;
  files: ExtensionFile[];
  created: string;
  likes: number;
  clones: number;
  published: boolean;
  revisions: ExtensionRevision[];
  advancedFeatures?: {
    monetization: boolean;
    webhook: boolean;
    translation: boolean;
  };
}

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  category: "Productivity" | "Privacy & Security" | "Developer Tools" | "Social & Media" | "Fun & Games" | "Automation";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  promptSeed: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
