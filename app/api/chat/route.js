import OpenAI from "openai";

// Check if API key is available
if (!process.env.OPENAI_API_KEY) {
  console.error("OPENAI_API_KEY is not set in environment variables");
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const body = await req.json();
  const { message } = body;

  // Check if API key is missing
  if (!process.env.OPENAI_API_KEY) {
    console.error("API Key missing - returning 500 error");
    return new Response(
      JSON.stringify({ 
        response: "Error: OpenAI API key is not configured. Please create a .env.local file with OPENAI_API_KEY=your_api_key_here" 
      }),
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a neutral, empathetic relationship mentor who always considers both sides and gives healthy communication advice.",
        },
        { role: "user", content: message },
      ],
    });

    return new Response(
      JSON.stringify({ response: completion.choices[0].message.content }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("OpenAI API Error:", error);
    return new Response(
      JSON.stringify({ 
        response: `Error: could not connect to AI. ${error.message}` 
      }),
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}
