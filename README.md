# QA Automation - Playwright

## Descripción

Proyecto de automatización de pruebas web desarrollado con Playwright y TypeScript como parte de la formación en QA Automation.

El proyecto utiliza SauceDemo como aplicación de prueba para verificar elementos básicos de su página de inicio, interacciones funcionales y un recorrido completo de compra End-to-End (E2E) en distintos navegadores.

## Tecnologías utilizadas

- Node.js
- npm
- TypeScript
- Playwright
- Chromium
- Firefox

## Requisitos previos

- Node.js instalado.
- npm disponible.

## Configuración del proyecto

El proyecto fue inicializado utilizando:

```bash
npm init playwright@latest
```

Durante la configuración se seleccionaron las siguientes opciones:

- Lenguaje: TypeScript.
- Carpeta de pruebas: tests.
- GitHub Actions: No.
- Instalación de navegadores: Sí.

Playwright quedó configurado para ejecutar las pruebas en Chromium y Firefox.

## Aplicación bajo prueba

**SauceDemo**

URL: https://www.saucedemo.com
Se utiliza la página de inicio de sesión, el catálogo de productos, el carrito y el flujo de checkout como entorno de pruebas.

### Datos de prueba públicos
SauceDemo provee usuarios de prueba directamente en su pantalla de inicio (sin credenciales privadas ni sensibles):
- **Usuario estándar:** `standard_user`
- **Contraseña pública:** `secret_sauce`

## Estructura del proyecto

```text
qa-automation-playwright/
│
├── docs/
│   ├── diagnostico-preentrega-3.md
│   └── trace-viewer-error.png
│
├── tests/
│   ├── sanity.spec.ts
│   ├── functional.spec.ts
│   └── checkout.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Pruebas implementadas

### 1. Sanity Test - Página de inicio de SauceDemo (Preentrega 1)

Archivo: `tests/sanity.spec.ts`

Verifica la carga inicial de la pantalla de login mediante locators semánticos:
1. Visibilidad del título principal (`Swag Labs`).
2. Visibilidad del campo de usuario.
3. Visibilidad del campo de contraseña.
4. Visibilidad del botón Login.

### 2. Suite de Tests Funcionales (Preentrega 2)

Archivo: `tests/functional.spec.ts`

Implementada con aislamiento por prueba (`test.beforeEach()`), locators semánticos (`getByPlaceholder`, `getByRole`, `getByText`) y assertions web-first:
1. **Smoke Test:** Verifica la carga inicial de la pantalla de inicio de sesión y la disponibilidad de sus campos y botón principal.
2. **Interacción exitosa:** Inicia sesión con `standard_user`, navega al catálogo (`inventory.html`), agrega un producto al carrito y valida la actualización del badge y del botón a `Remove`.
3. **Validación negativa (Credenciales inválidas):** Intenta autenticar con credenciales inválidas y verifica la visualización y el texto del mensaje de error.

### 3. Flujo End-to-End de Compra (Preentrega 3)

Archivo: `tests/checkout.spec.ts`

Automatiza un recorrido completo de usuario dividido en etapas mediante `test.step()` y sincronizado con assertions web-first sin pausas fijas:
1. **Inicio de sesión:** Autenticación exitosa con `standard_user`.
2. **Selección de productos:** Incorporación de dos productos al carrito (`Sauce Labs Backpack` y `Sauce Labs Bike Light`) y verificación del contador del carrito (`2`).
3. **Validación en carrito:** Navegación a `cart.html` y comprobación de que ambos productos estén listados.
4. **Checkout:** Carga de datos de envío en `checkout-step-one.html` y avance hacia el resumen de compra (`checkout-step-two.html`).
5. **Finalización:** Confirmación de la orden en `checkout-complete.html` validando el mensaje `Thank you for your order!`.

## Configuración de ejecución y evidencias

Archivo: `playwright.config.ts`

- Directorio de pruebas: `./tests`.
- URL base: `https://www.saucedemo.com`.
- Navegadores: Chromium y Firefox.
- Capturas de pantalla: `only-on-failure` (se generan automáticamente ante fallos).
- Trazas de ejecución: `retain-on-failure` (conserva el archivo `trace.zip` cuando una prueba falla para inspeccionarlo con Trace Viewer).
- Reporte: HTML.

## Diagnóstico de fallos

El análisis del fallo controlado investigado con Playwright Trace Viewer se encuentra documentado en:
- [Diagnóstico Preentrega 3](./docs/diagnostico-preentrega-3.md)

## Instalación

Para clonar y preparar el proyecto en un entorno local:

```bash
git clone [https://github.com/vascogomez/qa-automation-playwright.git](https://github.com/vascogomez/qa-automation-playwright.git)
cd qa-automation-playwright
npm install
npx playwright install
```

## Ejecución de pruebas

Para ejecutar toda la suite:

```bash
npm test
```

Para ejecutar únicamente el flujo E2E (Preentrega 3):

```bash
npx playwright test tests/checkout.spec.ts
```

Para ejecutar únicamente los tests funcionales (Preentrega 2):

```bash
npx playwright test tests/functional.spec.ts
```

Para ejecutar en modo visual (headed):

```bash
npx playwright test --headed
```

Para inspeccionar una traza guardada ante un fallo:

```bash
npx playwright show-trace ruta/al/archivo/trace.zip
```

## Autor

Emanuel Gómez Silva

QA Automation