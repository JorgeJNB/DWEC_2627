# Tarea 8 · Formulario de inscripción

**Jorge Núñez Barrales · DWEC · 2.º DAW · Curso 2026-27**


## Capturas

### a) Al abrir el formulario

![Formulario vacío con el nombre en la barra superior](capturas/a-pagina.png)


### b) Validación HTML5

![Aviso de Edge al dejar el nombre vacío](capturas/b-ej2-navegador.png)

al quitar required de ese campo desde el inspector y rellenar el resto, el formulario se envió con nombre vacío. Por eso el servidor tiene que comprobar lo que recibe.

### c) Envío por GET

![Página de recepción con la barra de direcciones y la tabla](capturas/c-ej3-recibido.png)

los datos viajan en la URL como pares de nombre y valor. 

### d) Errores junto al campo

![Mensajes de JavaScript debajo de los campos](capturas/d-ej4-errores.png)

se ven el nombre corto, el correo mal escrito, el teléfono con menos de nueve cifras y una fecha fuera del intervalo. 

### e) Eventos y resumen

![Comparación de correos, nivel, contador y resumen de FormData](capturas/e-ej5-ej6.png)

el nivel está en 8 y el comentario tiene 36 caracteres, Aparece un error porque los correos son distintos. El resumen de `FormData` muestra nueve datos.

## Reflexión

Con JavaScript puedo poner el aviso debajo del campo que falla.  También puedo quitarlo según se corrige y llevar el foco al primer error al enviar.  Comparar los dos correos es un ejemplo de una comprobacion entre campos.  Las validaciones del navegador se pueden cambiar desde el inspector.  El servidor tiene que validar cada petición porque también se puede enviar directamente.  En el callback flecha de `submit`, `this` se toma del contexto exterior y aqui vale `window`. Para obtener el formulario uso `e.target`.


## Uso de IA

He usado IA para agilizar la tarea, dandome los pasos a seguir y ayudarme con el codigo y dudas en la tarea.
