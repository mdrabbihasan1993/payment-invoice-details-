
export type PaymentStatus = 'Settled' | 'Processing' | 'Failed';

export interface Invoice {
  id: string;
  date: string;
  collected: number;
  deliveryFee: number;
  codFee: number;
  receivable: number;
  status: PaymentStatus;
  orderCount: number;
  txnId?: string;
  paidDate?: string;
}

export interface ToastState {
  message: string;
  type: 'success' | 'info' | 'error';
  visible: boolean;
}
