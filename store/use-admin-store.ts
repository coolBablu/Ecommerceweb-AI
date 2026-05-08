"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AdminProduct = {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  ratings?: number;
  images: string[];
};

export type AdminOrder = {
  _id: string;
  totalPrice: number;
  paymentStatus: string;
  paymentMethod?: string;
  status: string;
  createdAt: string;
};

export type AdminNotification = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
};

export type AdminMessage = {
  id: string;
  sender: string;
  preview: string;
  createdAt: string;
  unread: boolean;
};

export type AdminUser = {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  isActive: boolean;
  createdAt: string;
};

type AdminStore = {
  products: AdminProduct[];
  orders: AdminOrder[];
  users: AdminUser[];
  notifications: AdminNotification[];
  messages: AdminMessage[];
  isSidebarCollapsed: boolean;
  isDarkMode: boolean;
  setProducts: (products: AdminProduct[]) => void;
  addOrUpdateProduct: (product: AdminProduct) => void;
  removeProduct: (id: string) => void;
  setOrders: (orders: AdminOrder[]) => void;
  setUsers: (users: AdminUser[]) => void;
  setNotifications: (notifications: AdminNotification[]) => void;
  setMessages: (messages: AdminMessage[]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  markAllMessagesRead: () => void;
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
};

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      products: [],
      orders: [],
      users: [],
      notifications: [
        {
          id: "n-1",
          title: "3 new orders",
          description: "New order requests require confirmation.",
          createdAt: new Date().toISOString(),
          read: false,
        },
        {
          id: "n-2",
          title: "Low stock alert",
          description: "6 products are below minimum stock threshold.",
          createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          read: false,
        },
      ],
      messages: [
        {
          id: "m-1",
          sender: "Support Team",
          preview: "Customer asked for order return process details.",
          createdAt: new Date().toISOString(),
          unread: true,
        },
        {
          id: "m-2",
          sender: "Warehouse",
          preview: "Inventory sync completed for this morning batch.",
          createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          unread: false,
        },
      ],
      isSidebarCollapsed: false,
      isDarkMode: false,
      setProducts: (products) => set({ products }),
      addOrUpdateProduct: (product) =>
        set((state) => {
          const exists = state.products.some((item) => item._id === product._id);
          if (!exists) {
            return { products: [product, ...state.products] };
          }
          return {
            products: state.products.map((item) => (item._id === product._id ? product : item)),
          };
        }),
      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((item) => item._id !== id),
        })),
      setOrders: (orders) => set({ orders }),
      setUsers: (users) => set({ users }),
      setNotifications: (notifications) => set({ notifications }),
      setMessages: (messages) => set({ messages }),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) =>
            item.id === id ? { ...item, read: true } : item,
          ),
        })),
      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((item) => ({ ...item, read: true })),
        })),
      markAllMessagesRead: () =>
        set((state) => ({
          messages: state.messages.map((item) => ({ ...item, unread: false })),
        })),
      toggleSidebar: () =>
        set((state) => ({
          isSidebarCollapsed: !state.isSidebarCollapsed,
        })),
      toggleDarkMode: () =>
        set((state) => ({
          isDarkMode: !state.isDarkMode,
        })),
    }),
    { name: "kiddynest-admin-store" },
  ),
);
