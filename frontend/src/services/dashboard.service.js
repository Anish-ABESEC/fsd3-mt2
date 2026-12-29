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

export const fetchDashboardStats = async () => {
  const baseUrl = getApiBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/api/dashboard`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    return await parseResponse(response);
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error(
        'Unable to connect to the server. Please ensure the backend API is running.'
      );
    }
    throw error;
  }
};
