export interface Fraud {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
