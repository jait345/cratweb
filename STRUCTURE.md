# Estructura del Proyecto CratWeb

Para asegurar que el sistema sea escalable y modular, seguiremos esta estructura de carpetas:

```text
cratweb/
├── apps/
│   ├── editor/           # Aplicación React/Next.js (El Editor Visual)
│   │   ├── src/
│   │   │   ├── components/  # Componentes internos del editor
│   │   │   │   ├── layout/  # Canvas, Sidebar, PropertiesPanel
│   │   │   │   └── editor/  # DraggableItem, ComponentRenderer
│   │   │   ├── store/       # Zustand (Árbol de la página)
│   │   │   ├── lib/         # Utilidades de API
│   │   │   └── app/         # Next.js App Router
│   ├── api/              # Backend Node.js (Express)
│   │   ├── src/
│   │   │   ├── controllers/ # Lógica de guardado y exportación
│   │   │   ├── routes/      # Definición de endpoints
│   │   │   ├── services/    # Lógica de negocio (In-memory store)
│   │   │   └── middleware/  # Seguridad, Logging, Errores
├── packages/
│   ├── ui-kit/           # Componentes base
│   ├── schema/           # Tipos TypeScript y Zod Schemas
```

## Registro de Componentes (Registry)

Cada componente que el usuario puede arrastrar se define mediante un objeto de registro. Ejemplo de un `Button`:

```typescript
export const ButtonRegistry = {
  type: 'Button',
  name: 'Botón Estándar',
  icon: 'button-icon',
  defaultProps: {
    label: 'Haz clic aquí',
    variant: 'primary',
    link: '#'
  },
  editableProps: [
    { name: 'label', type: 'text', label: 'Texto del Botón' },
    { name: 'variant', type: 'select', options: ['primary', 'secondary', 'outline'], label: 'Estilo' },
    { name: 'link', type: 'url', label: 'Enlace' }
  ],
  styles: {
    backgroundColor: '#007bff',
    color: '#ffffff',
    borderRadius: '4px'
  }
};
```

## Flujo de Trabajo (Workflow)

1.  **Selección**: El usuario elige un componente del `Registry`.
2.  **Mutación**: Al arrastrarlo al canvas, se genera un nuevo nodo en el `Page JSON` con un UUID único.
3.  **Edición**: Al seleccionar el componente, el panel lateral genera controles basados en `editableProps`.
4.  **Sincronización**: Cualquier cambio actualiza el `Page JSON` en el estado global.
5.  **Exportación**: El `Page JSON` se envía a la API, donde los `exporters` lo transforman en el framework elegido.
