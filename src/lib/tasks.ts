import { getAccessToken } from './firebase';

export async function addTaskToDefaultList(params: { title: string, notes: string, due?: string }) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Google Tasks.");

  // First, get the default task list
  const listsResponse = await fetch('https://tasks.googleapis.com/tasks/v1/users/@me/lists', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  if (!listsResponse.ok) {
    throw new Error("Failed to fetch task lists");
  }
  
  const listsData = await listsResponse.json();
  const defaultList = listsData.items?.[0];
  
  if (!defaultList) throw new Error("No task lists found");

  // Then, create the task
  const task = {
    title: params.title,
    notes: params.notes,
    ...(params.due ? { due: new Date(params.due).toISOString() } : {})
  };

  const response = await fetch(`https://tasks.googleapis.com/tasks/v1/lists/${defaultList.id}/tasks`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Google Tasks API Error: ${errorData.error.message}`);
  }

  return await response.json();
}
