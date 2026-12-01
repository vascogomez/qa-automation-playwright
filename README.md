# QA Automation - Playwright

## Descripción

Proyecto de automatización de pruebas web desarrollado con Playwright y TypeScript como parte de la formación en QA Automation.

El proyecto utiliza SauceDemo como aplicación de prueba para verificar elementos básicos de su página de inicio mediante pruebas automatizadas en distintos navegadores.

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

Se utiliza la página de inicio de sesión como punto de partida para las primeras verificaciones funcionales.

## Estructura del proyecto

```text
qa-automation-playwright/
│
├── tests/
│   └── sanity.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Pruebas implementadas

### Sanity Test - Página de inicio de SauceDemo

Archivo: `tests/sanity.spec.ts`

El test verifica los siguientes elementos:

1. Visibilidad del logo.
2. Visibilidad del campo de usuario.
3. Visibilidad del campo de contraseña.
4. Visibilidad del botón Login.

Las verificaciones se realizan mediante locators y assertions de Playwright.

## Configuración de ejecución

Archivo: `playwright.config.ts`

- Directorio de pruebas: `./tests`.
- URL base: `https://www.saucedemo.com`.
- Navegadores: Chromium y Firefox.
- Capturas de pantalla: únicamente ante fallos.
- Reporte: HTML.
- Trace: disponible en el primer reintento.

## Instalación

Para clonar y preparar el proyecto en un entorno local:

```bash
git clone [https://github.com/vascogomez/qa-automation-playwright.git](https://github.com/vascogomez/qa-automation-playwright.git)
cd qa-automation-playwright
npm install
npx playwright install
```

## Ejecución de pruebas

Para ejecutar los tests:

```bash
npx playwright test
```

Para visualizar los resultados detallados en terminal:

```bash
npx playwright test --reporter=list
```

## Resultados obtenidos

Ejecución verificada:

| Navegador | Resultado |
|---|---|
| Chromium | 1 aprobado |
| Firefox | 1 aprobado |

**Resultado total: 2 pruebas aprobadas, 0 fallidas.**

## Autor

Emanuel Gómez Silva

QA Automation