# Fe, enfoque y florecer

Organizador personal en español y tonos morados, construido a partir de las 20 imágenes y el video aportados. Aplicación estática para **GitHub Pages**; no utiliza Vercel, dependencias de ejecución ni una base de datos externa.

La lista de cobertura y las diferencias entre las dos ediciones de las referencias están en [REFERENCIAS.md](REFERENCIAS.md).

## Funciones

- Panel con bienvenida, frase/versículo, cuentas regresivas en tiempo real, viaje destacado, prioridades, hitos, hábitos, eventos y ahorro.
- Calendario que reúne eventos, tareas y fechas de los módulos. Planificación anual, trimestral Q1–Q4, mensual, semanal y diaria.
- Visión escrita por siete áreas, collage digital con imágenes movibles, tamaños y capas, formatos horizontal/vertical/cuadrado y exportación PNG.
- Menús semanales de siete días, compra, rutinas y reinicio dominical.
- Presupuestos separados, ingresos/gastos, categorías, facturas, deudas/amortización, fondos y metas de coche. Los pagos vinculados a otros módulos se guardan una sola vez en el registro de movimientos.
- Viajes con portada, salida/regreso, cuenta regresiva, hotel, vuelos, reservas, pagos, ahorro, itinerario, equipaje y documentos.
- Mudanza, carrera/estudios, preparación CCS, enfermería y horas clínicas.
- Devocional anual con calendario, rachas y diario; estudio bíblico, oración y gratitud.
- Ayuda comunitaria de marzo/noviembre: planes por año, pagos, donaciones, menú, suministros, voluntarios, fotos e impacto.
- Maternidad/familia, citas de salud, pasos, entrenamientos, historial y gráficas, negocio, hogar, diario y progreso.
- Renombrar, ocultar y ordenar secciones/tarjetas; editar etiquetas; crear listas, tablas, notas y contadores; seis temas en la familia del morado y paleta propia.
- Copias de seguridad JSON, compatibilidad con los datos de la primera versión y funcionamiento sin conexión tras la primera carga mediante service worker.

## Datos y portabilidad

Los datos y las fotos personales permanecen en `localStorage` del navegador. **No hay sincronización automática en la nube.** Usa Ajustes → Descargar copia / Restaurar copia para transferirlos entre dispositivos. Las imágenes se reducen antes de guardarlas para aprovechar el espacio del navegador. Si se llena, la app avisa y permite descargar una copia.

La instalación en la pantalla de inicio depende de las funciones de cada navegador. Las fuentes tipográficas de Google son opcionales: la app utiliza fuentes del sistema cuando no están disponibles.

## Desarrollo y verificación

Sirve la carpeta con cualquier servidor estático. También puede abrirse `index.html` directamente; la instalación del service worker necesita HTTPS o localhost.

```sh
node tests/smoke.cjs
node scripts/build.cjs
```

Las pruebas comprueban 19 áreas, subpantallas, planificación por períodos, pagos únicos, deudas, calendario integrado, rachas, tarjetas personalizadas, validación y restauración. El build copia únicamente los catorce archivos de la app a `dist/`.

## GitHub Pages

El flujo [.github/workflows/pages.yml](.github/workflows/pages.yml) verifica y publica la app al subir cambios a `main`.

En el repositorio, selecciona **Settings → Pages → Source: GitHub Actions** y ejecuta el flujo. No requiere claves externas ni configuración de Vercel. Alternativamente, el proyecto raíz se puede publicar desde `main` / `(root)` sin compilar.

No subas tus copias JSON personales al repositorio. El build y el flujo de publicación no incluyen datos del navegador.
