const getApiBaseUrl = () => {
  const rawUrl = (import.meta.env.VITE_API_URL || '').trim();
  if (!rawUrl) {
    return '';
  }
  return rawUrl.replace(/\/+$/, '').replace(/\/api$/, '');
};

const parseResponse = async (response) => {
  let payload = null;
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    payload = await response.json();
  } else {
    const text = await response.text();
    payload = { message: text || 'Unexpected server response.' };
  }

  if (!response.ok) {
    const error = new Error(
      payload?.message || `Request failed with status ${response.status}.`
    );
    error.status = response.status;
    error.errors = payload?.errors || [];
    throw error;
  }

  return payload;
};

const handleNetworkError = (error) => {
  if (error.name === 'TypeError') {
    throw new Error(
      'Unable to connect to the server. Please check your network connection or backend service.'
    );
  }
  throw error;
};

export const getItems = async ({ search = '', reportType = 'All', category = 'All' } = {}) => {
  const baseUrl = getApiBaseUrl();
  const params = new URLSearchParams();

  if (search.trim()) params.set('search', search.trim());
  if (reportType && reportType !== 'All') params.set('reportType', reportType);
  if (category && category !== 'All') params.set('category', category);

  const queryString = params.toString();
  const url = `${baseUrl}/api/items${queryString ? `?${queryString}` : ''}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    return await parseResponse(response);
  } catch (error) {
    return handleNetworkError(error);
  }
};

export const getItemById = async (id) => {
  const baseUrl = getApiBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/api/items/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    return await parseResponse(response);
  } catch (error) {
    return handleNetworkError(error);
  }
};

export const createItem = async (itemData) => {
  const baseUrl = getApiBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/api/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(itemData),
    });
    return await parseResponse(response);
  } catch (error) {
    return handleNetworkError(error);
  }
};

export const updateItem = async (id, updates) => {
  const baseUrl = getApiBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/api/items/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(updates),
    });
    return await parseResponse(response);
  } catch (error) {
    return handleNetworkError(error);
  }
};

export const deleteItem = async (id) => {
  const baseUrl = getApiBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/api/items/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });
    return await parseResponse(response);
  } catch (error) {
    return handleNetworkError(error);
  }
};
