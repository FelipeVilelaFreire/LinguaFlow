import { adminHttpClient } from '../../shared/services/adminHttpClient';

const request = async (method, path, { params, body, signal } = {}) => {
  const payload = await adminHttpClient.request({
    method,
    path,
    params,
    body,
    signal,
  });

  return payload;
};

export const adminApi = {
  get: (path, params, options) => request('GET', path, { ...options, params }),
  post: (path, body, options) => request('POST', path, { ...options, body }),
  patch: (path, body, options) => request('PATCH', path, { ...options, body }),
  put: (path, body, options) => request('PUT', path, { ...options, body }),
  delete: (path, options) => request('DELETE', path, options),
};

export const normalizePaginatedResult = (payload) => ({
  rows: payload?.results ?? payload ?? [],
  count: payload?.count ?? (Array.isArray(payload) ? payload.length : 0),
  next: payload?.next ?? null,
  previous: payload?.previous ?? null,
});
