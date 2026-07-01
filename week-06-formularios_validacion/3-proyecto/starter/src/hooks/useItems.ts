// src/hooks/useItems.ts
// CRUD Hooks for Building Administration resources using TanStack Query & Axios.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateItemPayload, Item, UpdateItemPayload, ResourceType } from '../types';

export const ITEMS_QUERY_KEY = ['items'] as const;

export function useItems() {
  return useQuery<Item[]>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<any[]>('/posts?_limit=15');
      return data.map((post) => {
        const idNum = Number(post.id);
        const types: ResourceType[] = ['unit', 'owner', 'fee', 'maintenance'];
        const type = types[idNum % 4];

        const item: Item = {
          id: idNum,
          name: post.title.substring(0, 15),
          description: post.body,
          type,
        };

        if (type === 'unit') {
          item.unitNumber = `A-${100 + idNum}`;
          item.floor = Math.ceil(idNum / 4);
          item.areaSqm = 60 + (idNum % 3) * 20;
          item.unitStatus = idNum % 3 === 0 ? 'ocupado' : (idNum % 3 === 1 ? 'disponible' : 'en mantenimiento');
        } else if (type === 'owner') {
          item.email = `owner.${idNum}@building.com`;
          item.phone = `+57 300 456 ${String(1000 + idNum).substring(1)}`;
          item.ownedUnits = [`A-${100 + idNum}`];
        } else if (type === 'fee') {
          item.amount = 250000 + (idNum % 5) * 50000;
          item.feeCategory = 'administración';
          item.billingMonth = '2026-06';
          item.paymentStatus = idNum % 3 === 0 ? 'pagado' : (idNum % 3 === 1 ? 'pendiente' : 'vencido');
        } else if (type === 'maintenance') {
          item.location = `Torre A - Piso ${Math.ceil(idNum / 4)}`;
          item.priority = idNum % 4 === 0 ? 'urgente' : (idNum % 4 === 1 ? 'alta' : (idNum % 4 === 2 ? 'media' : 'baja'));
          item.maintenanceStatus = idNum % 3 === 0 ? 'abierta' : (idNum % 3 === 1 ? 'en progreso' : 'completada');
          item.reportedDate = `2026-06-${String(10 + (idNum % 15))}`;
        }

        return item;
      });
    },
  });
}

export function useItemById(id: number | string) {
  return useQuery<Item>({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<any>(`/posts/${id}`);
      const idNum = Number(data.id);
      const types: ResourceType[] = ['unit', 'owner', 'fee', 'maintenance'];
      const type = types[idNum % 4];

      const item: Item = {
        id: idNum,
        name: data.title.substring(0, 15),
        description: data.body,
        type,
      };

      if (type === 'unit') {
        item.unitNumber = `A-${100 + idNum}`;
        item.floor = Math.ceil(idNum / 4);
        item.areaSqm = 60 + (idNum % 3) * 20;
        item.unitStatus = idNum % 3 === 0 ? 'ocupado' : (idNum % 3 === 1 ? 'disponible' : 'en mantenimiento');
      } else if (type === 'owner') {
        item.email = `owner.${idNum}@building.com`;
        item.phone = `+57 300 456 ${String(1000 + idNum).substring(1)}`;
        item.ownedUnits = [`A-${100 + idNum}`];
      } else if (type === 'fee') {
        item.amount = 250000 + (idNum % 5) * 50000;
        item.feeCategory = 'administración';
        item.billingMonth = '2026-06';
        item.paymentStatus = idNum % 3 === 0 ? 'pagado' : (idNum % 3 === 1 ? 'pendiente' : 'vencido');
      } else if (type === 'maintenance') {
        item.location = `Torre A - Piso ${Math.ceil(idNum / 4)}`;
        item.priority = idNum % 4 === 0 ? 'urgente' : (idNum % 4 === 1 ? 'alta' : (idNum % 4 === 2 ? 'media' : 'baja'));
        item.maintenanceStatus = idNum % 3 === 0 ? 'abierta' : (idNum % 3 === 1 ? 'en progreso' : 'completada');
        item.reportedDate = `2026-06-${String(10 + (idNum % 15))}`;
      }

      return item;
    },
    enabled: !!id,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation<Item, Error, CreateItemPayload>({
    mutationFn: async (payload) => {
      const jsonPlaceholderPayload = {
        title: payload.name,
        body: payload.description,
        userId: 1,
      };
      const { data } = await apiClient.post<any>('/posts', jsonPlaceholderPayload);
      return {
        ...payload,
        id: Number(data.id) || Date.now(),
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation<Item, Error, UpdateItemPayload>({
    mutationFn: async (payload) => {
      const jsonPlaceholderPayload = {
        title: payload.name,
        body: payload.description,
        userId: 1,
      };
      const { data } = await apiClient.put<any>(`/posts/${payload.id}`, jsonPlaceholderPayload);
      return {
        ...payload,
        id: Number(data.id) || payload.id,
      };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...ITEMS_QUERY_KEY, variables.id] });
    },
  });
}
