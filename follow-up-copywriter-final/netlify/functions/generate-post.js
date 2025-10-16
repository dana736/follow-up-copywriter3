const fetch = require('node-fetch');

exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body);
    const { businessName, copyType, postType, tone, userInput } = body;

    const systemPrompt = `You are also a world-class direct response copywriter...`;

    let modifier = "";
    switch (copyType) {
      case "sales-letter":
        modifier = "\n\nWrite a 1,000+ word persuasive sales letter...";
        break;
      case "emails":
        modifier = "\n\nWrite 6 unique marketing emails...";
        break;
      case "sms":
        modifier = "\n\nWrite 6 separate SMS messages...";
        break;
      case "direct-mail":
        modifier = "\n\nWrite a 1-page direct mail letter...";
        break;
      case "ad-creatives":
        modifier = "\n\nWrite one 8–12 sentence mini sales letter...";
        break;
    }

    const userPrompt = `Business Name: ${businessName}
Copy Type: ${copyType}
Post Type: ${postType}
Tone: ${tone}

${userInput}${modifier}`;

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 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",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7
      })
    });

    const data = await openaiRes.json();
    if (!data || !data.choices || !data.choices[0]) {
      throw new Error("Invalid response from OpenAI");
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ content: data.choices[0].message.content })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message || "Unexpected error" })
    };
  }
};