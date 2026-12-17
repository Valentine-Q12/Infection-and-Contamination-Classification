export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { imageBase64 } = req.body;
  if (!imageBase64) {
    return res.status(400).json({ error: 'No image provided' });
  }

  const ROBOFLOW_URL =
    'https://serverless.roboflow.com/science-fair-workspace/workflows/surgical-wound-classification-wo3bo-2-convnextbase-t1-vsurgical-wound-classification-wo3bo-2-convnextbase-t1-logic';

  try {
    const response = await fetch(ROBOFLOW_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ROBOFLOW_API_KEY}`
      },
      body: JSON.stringify({
        inputs: {
          image: {
            type: 'base64',
            value: imageBase64
          }
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to contact Roboflow API', details: err.message });
  }
}
