// src/hooks/useItems.ts
// Custom hooks encapsulating domain fetching logic using TanStack Query.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateItemPayload, Item, ResourceType } from '../types';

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
          id: String(post.id),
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

export function useItemById(id: string | number) {
  return useQuery<Item>({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<any>(`/posts/${id}`);
      const idNum = Number(data.id);
      const types: ResourceType[] = ['unit', 'owner', 'fee', 'maintenance'];
      const type = types[idNum % 4];

      const item: Item = {
        id: String(data.id),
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
      // Create a mocked post payload for JSONPlaceholder
      const jsonPlaceholderPayload = {
        title: payload.name,
        body: payload.description,
        userId: 1,
      };
      const { data } = await apiClient.post<any>('/posts', jsonPlaceholderPayload);
      
      // Map back to Item format
      return {
        ...payload,
        id: String(data.id),
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create item:', error.message);
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}
