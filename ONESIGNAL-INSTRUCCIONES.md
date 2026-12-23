# MATERIAL FLOW — integración inicial de OneSignal

## Archivos incluidos
- `index.html`: conserva Firebase y las funciones existentes; añade OneSignal Web SDK v16, solicitud de permiso y vinculación de cada dispositivo con el UID/rol de Firebase.
- `OneSignalSDKWorker.js`: service worker oficial descargado desde OneSignal.

## Publicación en GitHub Pages
1. En el repositorio `Material-Flow`, reemplaza `index.html` por el de este paquete.
2. Sube `OneSignalSDKWorker.js` a la carpeta raíz, al mismo nivel que `index.html` (si ya existe, reemplázalo solo si el contenido difiere).
3. Confirma los cambios en la rama `main`.
4. Espera a que GitHub Pages termine el despliegue.
5. Abre `https://eduardomorenoguerra8-cmyk.github.io/Material-Flow/` en Chrome Android, actualiza el sitio e inicia sesión.
6. Pulsa **Activar avisos** y acepta el permiso del navegador.

## Importante: alcance de esta fase
Esta versión configura el SDK del navegador y asocia cada suscripción de OneSignal con el UID y el rol de Firebase. Esto registra los dispositivos para recibir Web Push.

**Todavía no envía automáticamente** avisos a otros usuarios cuando Firestore crea o actualiza una solicitud. Para eso hace falta un componente de servidor seguro que detecte los cambios en Firestore y llame a la API de OneSignal. La REST API Key nunca debe ponerse en `index.html` ni subirse a GitHub. Esa segunda parte debe configurarse por separado.
