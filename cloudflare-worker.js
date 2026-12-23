/**
 * MATERIAL FLOW — Cloudflare Worker (sin Firebase Blaze)
 * Secrets: FIREBASE_WEB_API_KEY, ONESIGNAL_REST_API_KEY
 * Optional variable: FIREBASE_PROJECT_ID (defaults to material-flow-e30c7)
 */
const APP_ID = "9eca8125-a6d3-4592-8e0f-e54ef2213b22";
const ALLOWED_ORIGIN = "https://eduardomorenoguerra8-cmyk.github.io";
function cors() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin"
  };
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json", ...cors() }
  });
}
async function firebaseIdentity(token, env) {
  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(env.FIREBASE_WEB_API_KEY)}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken: token }) }
  );
  if (!response.ok) throw new Error("Sesión de Firebase no válida.");
  const body = await response.json();
  const user = body.users?.[0];
  if (!user?.localId) throw new Error("No se pudo verificar el usuario.");
  return { uid: user.localId };
}
async function getProfile(uid, token, env) {
  const project = env.FIREBASE_PROJECT_ID || "material-flow-e30c7";
  const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/users/${encodeURIComponent(uid)}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) throw new Error("No se pudo verificar el perfil en Firestore. Revisa que cada usuario pueda leer su propio documento users/UID.");
  const doc = await response.json(), f = doc.fields || {};
  return { role: f.role?.stringValue || "", active: f.active?.booleanValue !== false };
}
async function sendOneSignal(env, payload) {
  const response = await fetch("https://api.onesignal.com/notifications?c=push", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Key ${env.ONESIGNAL_REST_API_KEY}` },
    body: JSON.stringify({ app_id: APP_ID, ...payload })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.errors?.join?.(", ") || `OneSignal respondió ${response.status}`);
  return body;
}
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors() });
    if (request.method !== "POST") return json({ error: "Método no permitido" }, 405);
    if (request.headers.get("Origin") !== ALLOWED_ORIGIN) return json({ error: "Origen no autorizado." }, 403);
    try {
      const h = request.headers.get("Authorization") || "";
      const token = h.startsWith("Bearer ") ? h.slice(7) : "";
      if (!token) return json({ error: "Falta la sesión de Firebase." }, 401);
      const identity = await firebaseIdentity(token, env);
      const profile = await getProfile(identity.uid, token, env);
      if (!profile.active || !["technician", "supplier", "admin"].includes(profile.role))
        return json({ error: "Usuario no autorizado." }, 403);
      const body = await request.json(), r = body.request || {};
      if (body.event === "request_created") {
        if (profile.role !== "technician" || r.uid !== identity.uid)
          return json({ error: "Solo el técnico propietario puede notificar una solicitud nueva." }, 403);
        const result = await sendOneSignal(env, {
          headings: { es: "Nueva solicitud de material" },
          contents: { es: `${r.material || "Material"} · ${r.name || "Técnico"} · ${r.line || ""} / ${r.station || ""}` },
          filters: [{ field: "tag", key: "role", relation: "=", value: "supplier" }]
        });
        return json({ ok: true, notificationId: result.id || null });
      }
      if (body.event === "request_fulfilled") {
        if (!["supplier", "admin"].includes(profile.role) || !r.uid || r.status !== "done")
          return json({ error: "No autorizado para avisar el surtido." }, 403);
        const result = await sendOneSignal(env, {
          headings: { es: "Tu material está surtido" },
          contents: { es: `${r.material || "Tu material"} ya fue marcado como surtido.` },
          include_aliases: { external_id: String(r.uid) },
          target_channel: "push"
        });
        return json({ ok: true, notificationId: result.id || null });
      }
      return json({ error: "Evento no reconocido." }, 400);
    } catch (e) {
      return json({ error: e.message || "Error interno." }, 400);
    }
  }
};
