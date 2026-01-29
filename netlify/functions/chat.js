export async function handler(event) {
  try {
    const { memory } = JSON.parse(event.body);

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.AI_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "tngtech/deepseek-r1t2-chimera:free",
          messages: memory
        })
      }
    );

    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: data.choices[0].message.content
      })
    };

  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ reply: "Server error" })
    };
  }
}
