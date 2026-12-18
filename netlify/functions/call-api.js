export default async (req) => {
  const { message } = await req.json();
  const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.API_KEY}`,
    },
    body: JSON.stringify({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: message }],
    }),
  });
  const data = await res.json();
  return new Response(
    JSON.stringify({ reply: data.choices?.[0]?.message?.content ?? "Error" }),
    { status: res.status, headers: { "Content-Type": "application/json" } }
  );
};
