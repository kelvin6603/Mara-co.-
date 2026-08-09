import { getAccessToken } from './firebase';

export async function createDietaryForm(title: string) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Google Forms.");

  const response = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: title,
        documentTitle: title,
      }
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Google Forms API Error: ${errorData.error.message}`);
  }

  const form = await response.json();
  
  // Add questions to the form
  await fetch(`https://forms.googleapis.com/v1/forms/${form.formId}:batchUpdate`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requests: [
        {
          createItem: {
            item: {
              title: "Do you have any dietary requirements or allergies?",
              questionItem: {
                question: {
                  required: true,
                  textQuestion: {
                    paragraph: true
                  }
                }
              }
            },
            location: { index: 0 }
          }
        },
        {
          createItem: {
            item: {
              title: "Any special medical conditions we should be aware of?",
              questionItem: {
                question: {
                  required: false,
                  textQuestion: {
                    paragraph: true
                  }
                }
              }
            },
            location: { index: 1 }
          }
        }
      ]
    }),
  });

  return form;
}
