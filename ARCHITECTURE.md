# CratWeb - Arquitectura del Editor de Sitios Web

Este documento describe la arquitectura y los estándares para CratWeb, un constructor de sitios web visual con exportación multi-framework.

## 1. Esquema JSON de la Página (Page JSON Schema)

El editor utiliza un formato JSON agnóstico para representar la estructura del sitio. Esto permite que los generadores de código (React, PHP, HTML) consuman la misma fuente de verdad.

### Estructura de un Nodo de Componente
```json
{
  "id": "uuid-1234",
  "type": "HeroSection",
  "props": {
    "title": "Bienvenido a CratWeb",
    "subtitle": "El constructor de sitios definitivo",
    "ctaText": "Empezar ahora",
    "ctaLink": "/contacto"
  },
  "styles": {
    "backgroundColor": "#ffffff",
    "padding": { "top": "20px", "bottom": "20px" },
    "responsive": {
      "mobile": { "padding": { "top": "10px" } }
    }
  },
  "children": [
    { "id": "uuid-5678", "type": "Button", "props": { ... } }
  ]
}
```

## 2. Registro de Componentes (Component Registry)

Cada componente debe estar registrado con sus metadatos para que el editor sepa cómo renderizarlo y qué propiedades permitir.

### Definición de un Componente
- **Type**: Identificador único (e.g., `HeroSection`).
- **Category**: (e.g., `Layout`, `Content`, `Media`).
- **EditableProps**: Lista de propiedades que el usuario puede cambiar en el panel lateral.
- **DropZones**: Áreas donde se pueden soltar otros componentes (para contenedores).

## 3. Estrategia de Generación de Código

El sistema utiliza un patrón de **Estrategia (Strategy Pattern)** para los exportadores:

1.  **Parser**: Recorre el árbol JSON de la página.
2.  **Transpiler**: Convierte cada nodo en el equivalente del framework destino.
    - **React**: Genera componentes funcionales con Hooks.
    - **Next.js**: Genera estructura de archivos basada en `app/` o `pages/`.
    - **PHP**: Genera archivos `.php` con lógica de plantillas simple.
    - **HTML/CSS**: Genera un archivo `.html` con estilos inline o en un `.css` separado.

## 4. Stack Tecnológico Sugerido

- **Frontend Editor**: React + TypeScript + Tailwind CSS + `react-dnd` o `dnd-kit`.
- **Estado Global**: Redux Toolkit o Zustand (para manejar el árbol de componentes).
- **Backend API**: Node.js (Express) para el servicio de exportación.
- **Generación de Código**: Handlebars.js o generadores basados en AST para mayor precisión.
