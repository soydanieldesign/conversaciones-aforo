# Conversaciones | AFORO

Experiencia web para explorar los recuerdos asociados a un lugar. La ficha se genera en el navegador y la persona puede descargarla en formato CSV o ponerse en contacto con AFORO por WhatsApp.

## Datos y seguridad

Este sitio estático no cuenta con base de datos ni transmite o almacena las respuestas en un servidor. El CSV se descarga al dispositivo de la persona; no es un registro centralizado de AFORO. No incluir información sensible en la ficha. El archivo público del repositorio no debe contener claves, credenciales, registros reales ni información privada.

El formulario muestra el texto introducido como texto y el archivo CSV protege las celdas que comienzan con caracteres que una hoja de cálculo puede interpretar como fórmulas. Esta medida no sustituye una auditoría de seguridad.

Si en el futuro se necesitan inscripciones centralizadas, será necesario elegir e implementar un servicio de almacenamiento con acceso restringido, definir qué información se recoge y para qué, y comprobar el flujo y la privacidad antes de usar datos reales.

## Publicación y mantenimiento

GitHub Pages publica la rama main. El dominio personalizado es conversaciones.aforo.co. Los cambios deben probarse antes y después de publicarse. El diseño incluye reglas para pantallas pequeñas y una alternativa con movimiento reducido; cada versión debe verificarse visualmente en dispositivos de diferentes tamaños.
