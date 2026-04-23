# Angular Signals - Price Demo

Proyecto Angular puro (sin backend) para explicar `signal`, `computed` y `effect`, incluyendo el caso de fallo cuando se usa un flag no reactivo (`autoUpdate = false`) como en el video.

## Que incluye

- `signal` writable: `price`, `quantity`, `autoUpdate`
- `computed` correcto: `total`
- `computed` roto intencionalmente: `brokenTotal`
- `effect`: logging reactivo en consola para observar recalculos

## Estructura principal

- `src/app/app.ts`: logica de signals y handlers
- `src/app/app.html`: UI de la demo
- `src/app/app.css`: estilos
- `src/app/app.spec.ts`: pruebas unitarias del caso roto y el caso correcto
- `docs/excalidraw-guide.md`: guia para el diagrama en Excalidraw
- `docs/video-script.md`: guion sugerido para el video explicativo

## Como ejecutar

```bash
npm install
npm start
```

Abrir `http://localhost:4200/`.

## Como probar

```bash
npm test -- --run
```

## Por que falla el caso de `autoUpdate = false`

En el caso roto, `legacyAutoUpdate` es un boolean normal, no un signal.

`brokenTotal` hace esto:

```ts
brokenTotal = computed(() => {
  if (this.legacyAutoUpdate) {
    return this.price() * this.quantity();
  }
  return 0;
});
```

Cuando `legacyAutoUpdate` esta en `false`, el `computed` retorna `0` sin leer `quantity()`. Por eso, **no registra dependencia con `quantity`**. Luego cambias `quantity`, pero ese `computed` no se invalida.

## Como hacerlo funcionar

### Opcion recomendada

Hacer reactivo el flag:

```ts
autoUpdate = signal(false);

total = computed(() => {
  if (this.autoUpdate()) {
    return this.price() * this.quantity();
  }
  return 0;
});
```

Al cambiar `autoUpdate` a `true`, el `computed` se reejecuta y registra las dependencias que correspondan.

### Opcion alternativa

Mantener el flag no reactivo y recalcular manualmente (menos idiomatico en Signals).

## Entregables solicitados

1. Repositorio GitHub del alumno con este proyecto.
2. Diagrama en Excalidraw (usar `docs/excalidraw-guide.md`).
3. Video explicativo (usar `docs/video-script.md`).
4. Respuesta tecnica: incluida en este README y en la UI de la app.
