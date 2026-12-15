# Diagnóstico de fallo - Preentrega 3

## Test analizado
`Flujo E2E completo: compra exitosa de dos productos en SauceDemo` (en `tests/checkout.spec.ts`).

## Qué fallo provoqué
Para probar que Playwright guardara bien la captura y la traza cuando algo sale mal, cambié a propósito el texto esperado en el último paso del checkout. En vez de verificar el mensaje real de compra exitosa (`Thank you for your order!`), le pedí que buscara el título `'Pedido rechazado'`.

## Resultado esperado vs. obtenido
* **Lo que esperaba el test:** Que al hacer clic en *Finish* apareciera visible un encabezado que dijera `'Pedido rechazado'`.
* **Lo que pasó realmente:** El test falló por timeout después de 5 segundos en Chromium y Firefox (`Timed out 5000ms waiting for expect(locator).toBeVisible()`), porque nunca encontró ningún elemento con ese texto.

## Lo que vi en Trace Viewer
Abrí el archivo `trace.zip` de la ejecución fallida y revisé el paso 5:
* Toda la compra (login, agregar los dos productos, ir al carrito y llenar el formulario) pasó sin problemas.
* En la captura de pantalla del momento del error se ve claramente que SauceDemo sí terminó la compra y mostró el mensaje real: **Thank you for your order!**.
* En la pestaña de errores confirma que el locator `getByRole('heading', { name: 'Pedido rechazado' })` quedó esperando 5 segundos hasta que cortó por tiempo.

![Captura del Trace Viewer mostrando el error](./trace-viewer-error.png)

## Causa del problema
No fue un error de la página ni de tiempos de carga; fue simplemente que la assertion estaba buscando un texto que no existe porque lo modifiqué a propósito para esta prueba.

## Cómo lo solucioné
Volví a dejar la validación original en `tests/checkout.spec.ts` apuntando a `'Thank you for your order!'` y corrí de nuevo `npm test` para confirmar que toda la suite volviera a pasar en verde.