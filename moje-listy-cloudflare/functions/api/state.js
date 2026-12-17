function checkAuth(request, env) {
  if (!env.LISTS_KV) {
    return new Response(
      JSON.stringify({ error: "Brak podpiętej bazy LISTS_KV w ustawieniach Cloudflare Pages" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
  const expectedPin = String(env.APP_PIN || "1234").trim();
  const providedPin = String(
    request.headers.get("X-App-Pin") || request.headers.get("X-Pin") || ""
  ).trim();

  if (providedPin !== expectedPin) {
    return new Response(
      JSON.stringify({ error: "Nieprawidłowy kod PIN" }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }
  return null;
}

export async function onRequestGet({ request, env }) {
  const err = checkAuth(request, env);
  if (err) return err;

  const saved = await env.LISTS_KV.get("lists_state");
  return new Response(saved || "{}", {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

async function handleSave({ request, env }) {
  const err = checkAuth(request, env);
  if (err) return err;

  const body = await request.text();
  try {
    JSON.parse(body);
  } catch {
    return new Response(
      JSON.stringify({ error: "Nieprawidłowy format JSON" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  await env.LISTS_KV.put("lists_state", body);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

export const onRequestPost = handleSave;
export const onRequestPut = handleSave;