import { getAccessToken } from './firebase';

export async function sendMessageToChatSpace(spaceName: string, messageText: string) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Google Chat.");

  const response = await fetch(`https://chat.googleapis.com/v1/${spaceName}/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: messageText,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Google Chat API Error: ${errorData.error.message}`);
  }

  return await response.json();
}

export async function createAndSendToSpace(spaceName: string, messageText: string) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Google Chat.");

  // Create space
  const createRes = await fetch('https://chat.googleapis.com/v1/spaces', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      spaceType: 'SPACE',
      displayName: spaceName,
    }),
  });

  if (!createRes.ok) {
    const errorData = await createRes.json();
    console.error("Failed to create space:", errorData);
    return null;
  }

  const space = await createRes.json();

  // Send message
  await sendMessageToChatSpace(space.name, messageText);
  return space;
}
