# Estado

Estado de la compilación, estado de la revisión y cifras del proyecto.

Una instantánea del 23 de diciembre de 2026. La versión actualizada es el [estado de implementación](https://github.com/electronic-health-records/electronic-health-records/blob/main/spec/14-implementation-status.md) generado, y el [registro de cambios](https://github.com/electronic-health-records/electronic-health-records/blob/main/CHANGELOG.md) indica lo que cada cambio no hizo o no verificó.

## Resumen

El proyecto es un esqueleto. Existe código para los elementos de «Construido» en la [página de funciones](@/funciones/). La mayor parte del registro clínico aún no está construida.

## Seguridad y revisión

- Todavía no hay un responsable de seguridad clínica designado, así que **ningún peligro ha sido aceptado ni cerrado**.
- Las tablas de roles y permisos son un primer borrador y no han tenido revisión clínica.
- Ningún clínico, abogado ni delegado de protección de datos ha revisado las especificaciones.
- Las traducciones están escritas por máquina hasta que las revise una persona hablante.
- El [registro de peligros](https://github.com/electronic-health-records/electronic-health-records/blob/main/governance/clinical-safety/hazard-log.csv) es público.

## Cifras

Contadas a partir del árbol de código fuente. Las cifras de pruebas cuentan pruebas escritas, no pruebas que pasan en una ejecución concreta.

| Dato | Valor |
|---|---|
| Versión del servicio | 0.3.0 |
| Versión del vinculador | 0.10.1 |
| Versión de la interfaz de usuario | 0.3.0 |
| Migraciones de base de datos | 61 |
| Registros de rutas | 174 |
| Pruebas del servicio | 1412, más 386 que necesitan una base de datos |
| Pruebas del vinculador | 159 |
| Pruebas unitarias de la interfaz de usuario | 705 |
| Pruebas de extremo a extremo de la interfaz de usuario | 224 |
| Tareas hechas | 338 |
| Tareas abiertas | 620 |
