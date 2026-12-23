# MATERIAL FLOW — Configuración de notificaciones sin Firebase Blaze

Este paquete conserva Firebase Auth/Firestore, GitHub Pages y OneSignal. Añade Cloudflare Worker como intermediario.

## Configuración necesaria
1. Entra a Cloudflare y crea una cuenta gratuita.
2. Abre Workers & Pages → Create → Worker.
3. Pega el contenido de `cloudflare-worker.js` y despliega.
4. En Settings → Variables and Secrets agrega:
   - Secret `FIREBASE_WEB_API_KEY`: la apiKey web de Firebase del proyecto.
   - Secret `ONESIGNAL_REST_API_KEY`: la REST API Key de OneSignal (no compartir ni subir a GitHub).
   - Variable opcional `FIREBASE_PROJECT_ID`: `material-flow-e30c7`.
5. Copia la URL HTTPS del Worker.
6. En `index.html`, reemplaza `PEGAR_AQUI_URL_DEL_WORKER` por esa URL.
7. Sube el `index.html` actualizado al repositorio GitHub `Material-Flow` y espera la publicación de GitHub Pages.

## Pruebas
- Inicia sesión como técnico con OneSignal suscrito y crea una solicitud.
- Verifica que la surtidora esté suscrita y tenga el tag `role=supplier`.
- Desde la surtidora marca una solicitud como surtida.
- Comprueba que el técnico reciba el push con la web cerrada.

## Seguridad y límites
- La REST API Key se guarda solo como secreto de Cloudflare.
- El Worker verifica el token de Firebase y consulta el perfil `users/{uid}`.
- Las reglas Firestore deben permitir que cada usuario autenticado lea su propio perfil.
- Cada dispositivo debe haber aceptado notificaciones y figurar como suscrito en OneSignal.
- El Worker aún no está desplegado ni tiene secretos configurados. Por eso los push automáticos no funcionarán hasta completar esos pasos.
- La cuota gratuita de Cloudflare puede cambiar; consulta el panel antes de desplegar.
