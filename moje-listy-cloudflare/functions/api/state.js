function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

function checkPin(request, env) {
  const expectedPin = env.APP_PIN || "1234";
  const providedPin = request.headers.get("X-App-Pin") || "";
  return providedPin === expectedPin;
}

export async function onRequestGet({ request, env }) {
  if (!checkPin(request, env)) {
    return jsonResponse({ error: "Nieprawidłowy PIN" }, 401);
  }
  if (!env.LISTS_KV) {
    return jsonResponse({ error: "Brak podpiętej bazy LISTS_KV w ustawieniach Cloudflare Pages" }, 500);
  }

  const raw = await env.LISTS_KV.get("state_v1");
  const items = raw ? JSON.parse(raw) : null;
  return jsonResponse({ items });
}

export async function onRequestPost({ request, env }) {
  if (!checkPin(request, env)) {
    return jsonResponse({ error: "Nieprawidłowy PIN" }, 401);
  }
  if (!env.LISTS_KV) {
    return jsonResponse({ error: "Brak podpiętej bazy LISTS_KV w ustawieniach Cloudflare Pages" }, 500);
  }

  try {
    const body = await request.json();
    if (!Array.isArray(body.items)) {
      return jsonResponse({ error: "Nieprawidłowy format danych" }, 400);
    }
    await env.LISTS_KV.put("state_v1", JSON.stringify(body.items));
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ error: "Błąd zapisu JSON" }, 400);
  }
}
