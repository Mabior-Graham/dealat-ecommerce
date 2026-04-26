export async function apiFetch(endpoint: string, options: any = {}) {
  const res = await fetch(`/api/v1${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  let data = null

  try {
    data = await res.json()
  } catch (err) {
    // response is empty or not JSON
    data = null
  }

  if (!res.ok) {
    throw new Error(data?.error || 'Something went wrong')
  }

  return data
}