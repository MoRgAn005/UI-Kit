export const API_URL = 'https://dummyjson.com';

// Общая функция GET-запроса. Проверяем код ответа перед чтением JSON.
export async function getJson(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('HTTP ' + response.status);
  }

  return response.json();
}
