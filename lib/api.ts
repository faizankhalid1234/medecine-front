const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://medecine-back.vercel.app/api';

async function handleResponse<T>(r: Response): Promise<T> {
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || r.statusText);
  return data as T;
}

export const api = {
  medicines: {
    getAll: (params?: { category?: string; search?: string; page?: number; limit?: number }) =>
      fetch(`${API_URL}/medicines?${new URLSearchParams(params as any).toString()}`).then(handleResponse),
    getById: (id: string) => fetch(`${API_URL}/medicines/${id}`).then(handleResponse),
    create: (data: any) =>
      fetch(`${API_URL}/medicines`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(handleResponse),
    update: (id: string, data: any) =>
      fetch(`${API_URL}/medicines/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(handleResponse),
    delete: (id: string) =>
      fetch(`${API_URL}/medicines/${id}`, { method: 'DELETE' }).then(handleResponse),
    syncFda: (limit = 30) =>
      fetch(`${API_URL}/medicines/sync-fda`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ limit }) }).then(handleResponse),
  },
  categories: {
    getAll: () => fetch(`${API_URL}/categories`).then(handleResponse),
  },
  auth: {
    login: (email: string, password: string) =>
      fetch(`${API_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) }).then(handleResponse),
    signup: (data: { name: string; email: string; phone: string; password: string }) =>
      fetch(`${API_URL}/auth/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(handleResponse),
    me: (token: string) =>
      fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } }).then(handleResponse),
  },
  seed: () =>
    fetch(`${API_URL}/seed`, { method: 'POST' }).then(handleResponse),
};

export const getMedicineImageUrl = (medicine: { image?: string; category?: string }) => {
  if (medicine?.image && medicine.image.startsWith('http')) return medicine.image;
  const imageMap: Record<string, string> = {
    'Antibiotics': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&q=80',
    'Pain Relief': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=600&fit=crop&q=80',
    'Cardiovascular': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=600&fit=crop&q=80',
    'Diabetes': 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=600&fit=crop&q=80',
    'Vitamins': 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&fit=crop&q=80',
    'Digestive': 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&fit=crop&q=80',
    'Respiratory': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&q=80',
    'Skin Care': 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=600&fit=crop&q=80',
  };
  return imageMap[medicine?.category || ''] || 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=600&fit=crop&q=80';
};
