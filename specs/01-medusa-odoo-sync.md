# Especificación: Sincronización de Órdenes (Medusa <-> Odoo)

## Estilos e imagenes para los productos iniciales.

```css
@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&family=Lexend:wght@100..900&display=swap");
@import "tailwindcss";
@import "@nuxt/ui";

@theme {
  /* Fonts */
  --font-sans: "Lexend", sans-serif;
  --font-title: "Fredoka", cursive;

  /* Colors - Brand */
  --color-brand-dark: #0d222d;
  --color-brand-charcoal: #292929;
  --color-brand-zinc: #2e3131;

  /* Colors - Energy (Orange) - #DB6C03 */
  --color-peach-50: #fff3e0;
  --color-peach-200: #ffcc80;
  --color-peach-400: #f49d37;
  --color-peach-500: #db6c03;
  --color-peach-700: #b35800;
  --color-peach-800: #8a4400;
  --color-peach-950: #4d2600;

  /* Colors - Systems (Verde) - #174909 */
  --color-sage-50: #e8f5e9;
  --color-sage-200: #a5d6a7;
  --color-sage-400: #4caf50;
  --color-sage-500: #2e7d32;
  --color-sage-700: #1b5e20;
  --color-sage-800: #174909;
  --color-sage-950: #0d2b05;

  /* Colors - Depth (Marrón) - #602D1F */
  --color-brown-50: #efebe9;
  --color-brown-200: #bcaaa4;
  --color-brown-400: #8d6e63;
  --color-brown-500: #602d1f;
  --color-brown-700: #4e342e;
  --color-brown-800: #3e2723;
  --color-brown-950: #1d110f;

  /* Colors - Clarity (Crema) - #F7EFC5 */
  --color-cream-50: #fffde7;
  --color-cream-200: #fff9c4;
  --color-cream-400: #fff176;
  --color-cream-500: #f7efc5;
  --color-cream-700: #fbc02d;
  --color-cream-800: #f9a825;
  --color-cream-950: #f57f17;

  /* Keep legacy for safety or internal use, but we shift focus */
  --color-glacier-500: #578c94;
  --color-denim-500: #5e86a6;
}

@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.custom-scrollbar {
  @apply [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent;

  &::-webkit-scrollbar-thumb {
    @apply rounded-full bg-peach-500/50 hover:bg-peach-400/80 transition-colors;
  }
}

.dark .custom-scrollbar {
  &::-webkit-scrollbar-thumb {
    @apply bg-peach-500/50 hover:bg-sage-500/80;
  }
}

:root {
  --ui-primary: var(--color-peach-500);
  --ui-neutral: var(--color-brand-charcoal);

  /* Background & Text Light Mode */
  --ui-bg: #f7efc5; /* Clarity Cream */
  --ui-text: #1d110f; /* Dark Brown/Depth */

  background-color: var(--ui-bg);
  color: var(--ui-text);
}

.dark {
  --ui-primary: var(--color-peach-500);
  --ui-neutral: var(--color-sage-200);

  /* Background & Text Dark Mode */
  --ui-bg: #0d222d; /* Dark Slate */
  --ui-text: #f7efc5; /* Cream for high contrast text */

  background-color: var(--ui-bg);
  color: var(--ui-text);
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-title);
  font-weight: 500;
}
```

imagen de la mascota de yourfocus: https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/Gemini_Generated_Image_nr7oocnr7oocnr7o.png

- titulo: Camiseta Edición "Mastery" – YourFocus Wood Duck

- descripcion:

```
Domina cada entorno con el símbolo de la polimatía.

Esta prenda no es solo moda, es una declaración de principios para quienes buscan la excelencia técnica y el enfoque absoluto. Inspirada en la versatilidad del Wood Duck, nuestra mascota simboliza la capacidad de destacar en múltiples mundos: tierra, mar y aire.

Lo que representa:

- Adaptabilidad Polimática: El pato como maestro de tres elementos, reflejando al profesional que domina diversas disciplinas.

- Diseño con Propósito: Estética geométrica en los colores oficiales de YourFocus, diseñada para resaltar sobre un fondo oscuro, simbolizando la claridad que emerge del caos.

- Agencia y Libertad: Un recordatorio visual de tu independencia y la capacidad de dirigir tu propio camino con foco y grit.

Detalles del producto:

- Estilo: Minimalismo técnico con el icónico Wood Duck.

- Concepto: Creado para el "Generalista Especializado" que valora el Clean Architecture tanto en su código como en su estilo de vida.
```

imagen del pensamiento rizomatico: https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/Gemini_Generated_Image_xnspn0xnspn0xnsp.png

- titulo: Camiseta Edición "Rhizome Mind" – Conexión Sin Jerarquías

- descripcion:

```
Visualiza la complejidad. Estructura el caos.

Inspirada en el concepto del pensamiento rizomático, esta prenda representa una forma de inteligencia que no tiene un centro único, sino que se expande en todas direcciones. Es la representación visual de cómo una mente enfocada conecta ideas, tecnologías y soluciones de manera orgánica y resiliente.

El Simbolismo detrás del Diseño:

- Conectividad No-Lineal: Al igual que un sistema de microservicios o una arquitectura bien distribuida, el rizoma crece por conexiones inesperadas. Representa una mente que no se limita a un solo camino, sino que explora múltiples nodos de conocimiento simultáneamente.

- Resiliencia Cognitiva: En el pensamiento rizomático, si una conexión se rompe, la red se regenera en otro punto. Es el uniforme de quienes poseen un Grit Mindset: aquellos que persisten y encuentran nuevas rutas ante cualquier bloqueo.

- Claridad en la Complejidad: El contraste de las líneas vibrantes sobre el fondo oscuro simboliza la capacidad del profesional para extraer lógica y orden a partir de sistemas complejos.

Ideal para:
Desarrolladores, arquitectos de software y mentes creativas que entienden que el aprendizaje no es una escalera, sino una red infinita de posibilidades.

Domina el sistema. Sé el nodo que lo conecta todo.
```

modelo 3d de un envase de magnesio: https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/8f08b9ab-ca65-4e76-a2c3-ba4711d2e679.glb

- titulo: Magnesio YourFocus

- descripcion:

```
Magnecio YourFocus.

```

modelo 3d del cerebro de yourfocus: https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/cerebro_sticker_3d.glb

- titulo: Cerebro 3D de YourFocus

- descripcion:

```
Parece una galleta.

```

## Contexto (Proporcionado por Tessl/Comunidad)

Para sincronizar un e-commerce headless (MedusaJS v2) con un ERP (Odoo v17+), la mejor práctica comprobada es la arquitectura impulsada por eventos (Event-Driven Architecture) en lugar de la sincronización síncrona/bloqueante (Polling), debido a problemas de concurrencia y tiempos de respuesta.

- **MedusaJS (Emisor):** Cuando se crea una orden (`order.placed`), un Suscriptor (Subscriber) escucha el evento de forma asíncrona, formatea los datos y los envía a Odoo vía su API XML-RPC (o Webhooks).
- **Odoo (Receptor):** Recibe la orden como un "Presupuesto" o "Pedido de Venta" (Sale Order).

## Reglas de Arquitectura Estricta (Spec Kit)

1. **Directorio del Suscriptor:** Todos los suscriptores deben residir en `apps/medusa-backend/src/subscribers/`.
2. **Nomenclatura:** El archivo debe llamarse `odoo-order-sync.ts`.
3. **Gestión de Errores:** Todo fallo en la comunicación con Odoo debe registrarse usando el logger nativo de Medusa. ¡Bajo ninguna circunstancia una falla en Odoo debe evitar que el cliente complete su compra en el Storefront!
4. **Credenciales:** La URL de Odoo, el usuario y el password deben venir OBLIGATORIAMENTE de variables de entorno (`ODOO_URL`, `ODOO_DB`, `ODOO_USER`, `ODOO_PASSWORD`). Nunca _hardcodeadas_.

## Tareas de Implementación (Para Antigravity)

- [ ] Tarea 1: Asegurar que la Base de Datos PostgreSQL local de Odoo y Medusa esté lista.
- [ ] Tarea 2: Crear el archivo `.env` en `apps/medusa-backend` con los parámetros de Odoo generados del `docker-compose.yml`.
- [ ] Tarea 3: Crear la estructura del suscriptor `apps/medusa-backend/src/subscribers/odoo-order-sync.ts` con un cascarón vacío preparado.
