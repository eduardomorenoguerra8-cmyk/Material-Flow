# MATERIAL FLOW — conexión Firebase pendiente

Esta carpeta contiene el primer prototipo navegable. En esta etapa los datos se guardan únicamente en el almacenamiento local del navegador (`localStorage`), por lo que NO se comparten entre teléfonos ni computadoras.

Para habilitar operación real:
1. Crear un proyecto Firebase independiente para MATERIAL FLOW (no reutilizar el proyecto de EDW WORK para mantener los datos separados).
2. Habilitar Firebase Authentication y Cloud Firestore.
3. Configurar alta de cuentas administradas y asignación de dispositivo con autenticación real. Nombre + número de empleado por sí solos no son autenticación segura.
4. Conectar el cliente Firebase a esta app y reemplazar almacenamiento local por Firestore en tiempo real.
5. Publicar reglas Firestore que permitan al técnico leer únicamente sus solicitudes; a la surtidora leer y actualizar estados; y al administrador administrar usuarios y dispositivos.
6. Probar con dos teléfonos y una computadora antes de usarla en producción.

No pegar claves privadas ni credenciales de servicio en archivos públicos. La configuración web de Firebase puede estar en el cliente, pero la seguridad debe residir en Authentication y reglas de Firestore.
