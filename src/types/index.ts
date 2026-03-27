export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: 'Ready-Mixed Concrete' | 'Aggregates & Materials' | 'Concrete Blocks';
  strength?: number;
  applications: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface PageContent {
  id: string;
  title: string;
  subtitle: string;
  content: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface QuoteRequestData {
  name: string;
  email: string;
  phone: string;
  projectDetails: string;
  projectType: string;
  concreteVolume: number;
  deliveryDate: string;
  message: string;
}
