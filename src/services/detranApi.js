import { vehicleTaxes as mockTaxes, vehicles as mockVehicles } from '../mocks/vehicles';

// Expo só inlina variáveis EXPO_PUBLIC_* referenciadas com dot notation em process.env.
const BASE_URL = (process.env.EXPO_PUBLIC_DETRAN_API_URL || 'https://www.detran.com').replace(
  /\/+$/,
  '',
);
const USE_MOCK = process.env.EXPO_PUBLIC_DETRAN_USE_MOCK === 'true';
const TIMEOUT_MS = Number(process.env.EXPO_PUBLIC_DETRAN_TIMEOUT_MS) || 15000;

let authToken = process.env.EXPO_PUBLIC_DETRAN_API_TOKEN || '';

export function setAuthToken(token) {
  authToken = token || '';
}

export const isMockMode = USE_MOCK;

export class DetranApiError extends Error {
  constructor(message, { code, status, details } = {}) {
    super(message);
    this.name = 'DetranApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

function messageForStatus(status) {
  if (status === 401 || status === 403) return 'Sessão expirada ou sem permissão no Detran.';
  if (status === 404) return 'Registro não encontrado no Detran.';
  if (status === 409) return 'Este veículo já está vinculado.';
  if (status === 422 || status === 400) return 'Dados inválidos. Confira placa e Renavam.';
  if (status >= 500) return 'O serviço do Detran está indisponível. Tente novamente mais tarde.';
  return `Erro inesperado do Detran (HTTP ${status}).`;
}

async function parseBody(response) {
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);
  const abortFromCaller = () => controller.abort();
  signal?.addEventListener?.('abort', abortFromCaller);

  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (err) {
    if (timedOut) {
      throw new DetranApiError('O Detran demorou para responder. Tente novamente.', {
        code: 'TIMEOUT',
      });
    }
    if (signal?.aborted) {
      throw new DetranApiError('Requisição cancelada.', { code: 'ABORTED' });
    }
    throw new DetranApiError('Não foi possível conectar ao Detran. Verifique sua conexão.', {
      code: 'NETWORK',
      details: err,
    });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener?.('abort', abortFromCaller);
  }

  const data = await parseBody(response);
  if (!response.ok) {
    const serverMessage = data && typeof data === 'object' ? data.message : undefined;
    throw new DetranApiError(serverMessage || messageForStatus(response.status), {
      code: 'HTTP',
      status: response.status,
      details: data,
    });
  }
  return data;
}

// Aceita tanto um array puro quanto { data: [...] } / { <key>: [...] }.
function unwrapList(data, key) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function unwrapItem(data, key) {
  return data?.[key] ?? data?.data ?? data;
}

// --- Mock (EXPO_PUBLIC_DETRAN_USE_MOCK=true) ---

const MOCK_DELAY_MS = 600;
let mockStore = mockVehicles.map((v) => ({ ...v }));

function delay(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY_MS));
}

const mockApi = {
  fetchVehicles: () => delay(mockStore.map((v) => ({ ...v }))),
  fetchVehicleTaxes: (plate) => delay((mockTaxes[plate] || []).map((t) => ({ ...t }))),
  addVehicle: (plate, renavam) => {
    if (mockStore.some((v) => v.plate === plate)) {
      return delay(null).then(() => {
        throw new DetranApiError(messageForStatus(409), { code: 'HTTP', status: 409 });
      });
    }
    const vehicle = {
      id: String(Date.now()),
      brand: 'FIAT',
      model: 'VEÍCULO ADICIONADO',
      plate,
      renavam,
    };
    mockStore = [...mockStore, vehicle];
    return delay({ ...vehicle });
  },
  removeVehicle: (id) => {
    mockStore = mockStore.filter((v) => v.id !== id);
    return delay(null);
  },
};

// --- API pública ---

export async function fetchVehicles(cpfOuIdentificador, { signal } = {}) {
  if (USE_MOCK) return mockApi.fetchVehicles();
  const query = cpfOuIdentificador ? `?owner=${encodeURIComponent(cpfOuIdentificador)}` : '';
  const data = await request(`/vehicles${query}`, { signal });
  return unwrapList(data, 'vehicles');
}

export async function fetchVehicleTaxes(plate, { signal } = {}) {
  if (USE_MOCK) return mockApi.fetchVehicleTaxes(plate);
  const data = await request(`/vehicles/${encodeURIComponent(plate)}/taxes`, { signal });
  return unwrapList(data, 'taxes');
}

export async function addVehicle(plate, renavam, { owner, signal } = {}) {
  if (USE_MOCK) return mockApi.addVehicle(plate, renavam);
  const data = await request('/vehicles', {
    method: 'POST',
    body: { plate, renavam, ...(owner ? { owner } : {}) },
    signal,
  });
  return unwrapItem(data, 'vehicle');
}

export async function removeVehicle(id, { signal } = {}) {
  if (USE_MOCK) return mockApi.removeVehicle(id);
  await request(`/vehicles/${encodeURIComponent(id)}`, { method: 'DELETE', signal });
}
