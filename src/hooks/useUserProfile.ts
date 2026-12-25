import { useCallback, useEffect, useState } from 'react';

export interface UserProfile {
  fullName: string;
  phone: string;
  favoriteTable: string;
  notes: string;
}

export interface OrderHistoryItem {
  id: string;
  nameFa: string;
  quantity: number;
  price: number;
  details?: string;
}

export interface OrderHistoryRecord {
  orderCode: string;
  createdAt: string;
  tableNumber: string;
  note: string;
  items: OrderHistoryItem[];
  totalPrice: number;
}

const PROFILE_KEY = 'florence_user_profile_v1';
const ORDERS_KEY = 'florence_order_history_v1';

const EMPTY_PROFILE: UserProfile = {
  fullName: '',
  phone: '',
  favoriteTable: '',
  notes: '',
};

function loadProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      favoriteTable: typeof parsed.favoriteTable === 'string' ? parsed.favoriteTable : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return EMPTY_PROFILE;
  }
}

function loadOrderHistory(): OrderHistoryRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OrderHistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [orderHistory, setOrderHistory] = useState<OrderHistoryRecord[]>(() => loadOrderHistory());

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [orderHistory]);

  const updateProfile = useCallback((next: UserProfile) => {
    setProfile(next);
  }, []);

  const addOrderRecord = useCallback((record: OrderHistoryRecord) => {
    setOrderHistory((prev) => [record, ...prev].slice(0, 20));
  }, []);

  const clearOrderHistory = useCallback(() => {
    setOrderHistory([]);
  }, []);

  return {
    profile,
    orderHistory,
    updateProfile,
    addOrderRecord,
    clearOrderHistory,
  };
}
