# MATERIAL FLOW — conexión Firebase

## Qué incluye
- Inicio de sesión con Firebase Authentication (correo y contraseña).
- Alta pública limitada a perfiles de técnico.
- Solicitudes guardadas en Cloud Firestore y sincronizadas en tiempo real.
- Técnicos consultan únicamente sus solicitudes.
- Surtidora entra a un panel exclusivo de surtido: ve pendientes, materiales en proceso e historial de surtidos; puede cambiar el estado a En proceso o Surtido.
- Administrador puede consultar y actualizar solicitudes y administrar documentos de perfil.

## Antes de publicar
1. En Firebase Console > Authentication > Sign-in method, habilita Email/Password.
2. En Cloud Firestore > Reglas, pega el contenido completo de `FIRESTORE_RULES.txt` y pulsa Publicar.
3. La configuración web de Firebase ya está integrada en `index.html`. La `apiKey` web es una clave identificadora pública; la protección real depende de Authentication y las reglas de Firestore. No agregues claves privadas ni cuentas de servicio al repositorio.
4. En Authentication > Users, crea manualmente la cuenta de la surtidora y la cuenta del administrador (correo y contraseña).
5. Copia el UID de cada cuenta. En Firestore > Datos, crea una colección `users` y un documento cuyo ID sea exactamente ese UID:
   - Surtidora: `{ "name": "Nombre de la surtidora", "employee": "NUMERO", "email": "correo", "role": "supplier", "active": true }`
   - Administrador: `{ "name": "Nombre administrador", "employee": "NUMERO", "email": "correo", "role": "admin", "active": true }`
   Los campos deben ser de tipo string salvo `active`, que debe ser boolean.
6. Los técnicos pueden usar “Registrar técnico” en la aplicación. Su perfil se crea con rol `technician`.
7. Prueba con dos cuentas de técnico y una cuenta de surtidora en dispositivos distintos antes de usarlo en operación.

## Seguridad y límites
- No existe selección libre de rol en la pantalla de acceso.
- El registro público solo crea técnicos. No permite crear perfiles supplier/admin.
- Las reglas impiden que un técnico lea o cambie solicitudes ajenas.
- Las cuentas de surtidora y administrador se aprovisionan manualmente en Firebase Console. El panel de usuarios es informativo; la creación de cuentas Authentication no se realiza desde el navegador.
- Desactiva usuarios cambiando `active` a `false` en su documento `users/{uid}` y elimina/bloquea la cuenta correspondiente en Authentication cuando proceda.
- Activa Firebase App Check y establece una política corporativa de contraseñas antes de uso productivo.
