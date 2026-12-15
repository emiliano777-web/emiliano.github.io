# Publicar el sistema con Google Sheets

Esta versión usa Apps Script como servidor y una hoja privada de Google Sheets
como base de datos. No utiliza Firebase. La página que sincroniza es la URL de
la aplicación web de Apps Script; la versión de GitHub Pages o el archivo local
no pueden compartir datos entre dispositivos.

## Crear el proyecto

1. Crea un proyecto en [Google Apps Script](https://script.google.com/).
2. En `Code.gs`, pega el contenido de este directorio.
3. En el editor, crea tres archivos HTML. Copia el contenido indicado:
   - `examen2`: `examen2.html`
   - `styles`: `styles.html`
   - `client`: `client.html`
4. Guarda el proyecto. En el selector de funciones, elige `setup_` y pulsa
   **Ejecutar**. Acepta los permisos solicitados.
5. En el registro de ejecución, abre el enlace de la hoja creada y compártela
   como **Editor** únicamente con las cuentas Google del personal autorizado.

## Publicar y dar acceso

1. En Apps Script, pulsa **Implementar → Nueva implementación → Aplicación web**.
2. Elige **Ejecutar como: usuario que accede a la aplicación web**.
3. Permite el acceso a usuarios con cuenta Google.
4. Implementa y abre la URL que termina en `/exec`. Cada persona debe iniciar
   sesión con una cuenta a la que también hayas dado acceso de Editor a la hoja.
5. Usa esa URL en todos los dispositivos. La lista se actualiza automáticamente
   cada 15 segundos.
6. En cada dispositivo, abre la página de GitHub, pega esa URL `/exec` en la
   portada y pulsa **Guardar enlace y abrir sistema**. El enlace se recuerda en
   ese navegador.

No compartas la hoja con “cualquier persona que tenga el enlace”. El acceso del
servidor se ejecuta con la cuenta de cada usuario y Google Sheets comprueba sus
permisos. Si ya tenías alumnos en la versión antigua, esos datos estaban en el
almacenamiento local del navegador y no se copian automáticamente a la hoja.
