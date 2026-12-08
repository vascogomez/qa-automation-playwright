# QA Automation - Playwright

## Descripción

Proyecto de automatización de pruebas web desarrollado con Playwright y TypeScript como parte de la formación en QA Automation.

El proyecto utiliza SauceDemo como aplicación de prueba para verificar elementos básicos de su página de inicio y flujos funcionales mediante pruebas automatizadas en distintos navegadores.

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
Se utiliza la página de inicio de sesión y el catálogo de productos como punto de partida para las verificaciones funcionales.

### Datos de prueba públicos
SauceDemo provee usuarios de prueba directamente en su pantalla de inicio (sin credenciales privadas ni sensibles):
- **Usuario estándar:** `standard_user`
- **Usuario bloqueado:** `locked_out_user`
- **Contraseña pública:** `secret_sauce`

## Estructura del proyecto

```text
qa-automation-playwright/
│
├── tests/
│   ├── sanity.spec.ts
│   └── functional.spec.ts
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

El test verifica los siguientes elementos:

1. Visibilidad del logo.
2. Visibilidad del campo de usuario.
3. Visibilidad del campo de contraseña.
4. Visibilidad del botón Login.

Las verificaciones se realizan mediante locators y assertions de Playwright.

### 2. Suite de Tests Funcionales (Preentrega 2)

Archivo: `tests/functional.spec.ts`

Implementada con aislamiento por prueba (`test.beforeEach()`), locators semánticos (`getByPlaceholder`, `getByRole`, `getByText`) y assertions web-first:

1. **Smoke Test:** Verifica la carga inicial de la pantalla de inicio de sesión y la disponibilidad de sus campos y botón principal.
2. **Interacción exitosa:** Inicia sesión con el usuario de prueba `standard_user`, navega al catálogo (`inventory.html`), agrega un producto al carrito y valida la actualización del badge y del botón a `Remove`.
3. **Validación negativa (Credenciales inválidas):** Intenta autenticar con credenciales inválidas y verifica la visualización y el texto del mensaje de error.
4. **Validación negativa (Usuario bloqueado):** Intenta ingresar con `locked_out_user` y valida el mensaje de bloqueo de cuenta (`Sorry, this user has been locked out.`).

## Configuración de ejecución

Archivo: `playwright.config.ts`

- Directorio de pruebas: `./tests`.
- URL base: `[https://www.saucedemo.com](https://www.saucedemo.com)`.
- Navegadores: Chromium y Firefox.
- Capturas de pantalla: únicamente ante fallos.
- Reporte: HTML.
- Trace: disponible en el primer reintento.

## Instalación

Para clonar y preparar el proyecto en un entorno local:

```bash
git clone https://github.com/vascogomez/qa-automation-playwright.git
cd qa-automation-playwright
npm install
npx playwright install
```

## Ejecución de pruebas

Para ejecutar toda la suite:

```bash
npx playwright test
```

Para ejecutar únicamente los tests funcionales (Preentrega 2):

```bash
npx playwright test tests/functional.spec.ts
```

Para ejecutar en modo visual (headed):

```bash
npx playwright test --headed
```

Para visualizar los resultados detallados en terminal:

```bash
npx playwright test --reporter=list
```

## Resultados obtenidos

### Preentrega 1 — Sanity Test (`tests/sanity.spec.ts`)
| Navegador | Resultado |
|---|---|
| Chromium | 1 aprobado |
| Firefox | 1 aprobado |

**Subtotal Preentrega 1: 2 pruebas aprobadas, 0 fallidas.**

### Preentrega 2 — Suite Funcional (`tests/functional.spec.ts`)
| Navegador | Resultado |
|---|---|
| Chromium | 3 aprobados |
| Firefox | 3 aprobados |

**Subtotal Preentrega 2: 6 pruebas aprobadas, 0 fallidas.**

---

**Resultado total de la suite completa: 8 pruebas aprobadas, 0 fallidas.**

## Autor

Emanuel Gómez Silva

QA Automation