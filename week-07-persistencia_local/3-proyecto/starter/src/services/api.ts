// src/services/api.ts
// Axios client and mapped services for Building Administration resources.

import axios from 'axios';
import type { Item, ResourceType } from '../types';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchItems(): Promise<Item[]> {
  const { data } = await api.get<any[]>('/posts', { params: { _limit: 15 } });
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
}

export async function fetchItemById(id: number | string): Promise<Item> {
  const { data } = await api.get<any>(`/posts/${id}`);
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
}

export async function createItem(payload: Omit<Item, 'id'>): Promise<Item> {
  const jsonPlaceholderPayload = {
    title: payload.name,
    body: payload.description,
    userId: 1,
  };
  const { data } = await api.post<any>('/posts', jsonPlaceholderPayload);
  return {
    ...payload,
    id: Number(data.id) || Date.now(),
  };
}

export async function updateItem(
  id: number | string,
  payload: Partial<Omit<Item, 'id'>>,
): Promise<Item> {
  const jsonPlaceholderPayload = {
    title: payload.name,
    body: payload.description,
    userId: 1,
  };
  const { data } = await api.put<any>(`/posts/${id}`, jsonPlaceholderPayload);
  return {
    id: Number(id),
    name: payload.name || data.title,
    description: payload.description || data.body,
    type: payload.type || 'unit',
    ...payload,
  } as Item;
}
