export type Lang = 'en' | 'ur';
export type Theme = 'light' | 'dark';

export interface MenuItem {
  id: string;
  nameEn: string;
  nameUr: string;
  categoryEn: string;
  categoryUr: string;
  pricePkr: number;
  available: boolean;
  prepTimeMins: number;
  descriptionEn: string;
  descriptionUr: string;
}

export interface OrderLineItem {
  itemId: string;
  nameEn: string;
  nameUr: string;
  quantity: number;
  unitPricePkr: number;
}

export type OrderStatus = 'pending' | 'completed';

export interface DashboardOrder {
  id: string;
  customerName: string;
  area: string;
  itemsSummaryEn: string;
  itemsSummaryUr: string;
  totalPkr: number;
  status: OrderStatus;
  time: string;
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'bot';
  text: string;
  timestamp: string;
  showOrderForm?: boolean;
  orderReceipt?: {
    orderId: string;
    customerName: string;
    area: string;
    items: OrderLineItem[];
    subtotalPkr: number;
    deliveryFeePkr: number;
    totalPkr: number;
  };
}
