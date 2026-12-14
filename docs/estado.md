# Estado

## En curso

- Rediseño "Informe" en la rama `feat/rediseno-informe` (14-12-2026): portada que convierte el CV en un informe, filtros cruzados por industria y tecnología, contenido al día con el CV del 14-12 y sin teléfono. Verificado en local (typecheck, lint, build, capturas a 390 y 1440 px en claro y oscuro, interacción). Falta la revisión de Carlos y su pedido para integrar.

## Pendientes

1. Completar `docs/producto.md` (meta con métrica, mensaje del CEO, HEART).
2. Borrar la rama remota `fix/seguridad-next`: `main` ya trae el mismo `next` y `eslint-config-next` (16.4.5). Su árbol difiere solo en que no tiene el esqueleto de D-0018.
3. Alinear `node-version` de `deploy.yml` (22) con `.nvmrc` (24).

## Brechas

- Decisiones de contenido pendientes de Carlos: nombres de las 18 organizaciones en el sitio, teléfono en el CV en PDF y proyectos de Moliq en el portafolio.

## Mejoras

- Reemplazar `legacy/` por su historia en git y borrarlo.
