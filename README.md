# Brain Training

Una app para practicar cálculo mental a tu ritmo. Empiezas con multiplicaciones y divisiones. Más adelante aparecen fracciones, porcentajes y estimaciones. La dificultad se ajusta según tus respuestas y los ejercicios que toca repasar vuelven a aparecer en sesiones posteriores.

**[Probar Brain Training](https://zziggurat.github.io/Brain-training-V2/)**

![Panel Análisis de Brain Training con el progreso semanal, las fortalezas y el historial de práctica](docs/analisis.png)

*Datos de ejemplo.*

El progreso se guarda en el navegador. En **Análisis** puedes ver cómo te fue y qué conviene practicar.

## Ejecutar en local

Clona el repositorio y arranca un servidor desde la raíz con Python 3:

```sh
git clone https://github.com/Zziggurat/Brain-training-V2.git
cd Brain-training-V2
python -m http.server 8000
```

Abre [localhost:8000](http://localhost:8000) en el navegador.

## Pruebas

Con Node.js 24, ejecuta `npm test` desde la raíz. Las pruebas cubren cómo se ajusta la dificultad, cuándo reaparecen los ejercicios y cómo se generan los problemas de cada etapa. GitHub Actions las ejecuta en los pull requests y al actualizar `main`.

La prueba de navegador completa una sesión inteligente y comprueba el resumen. Para correrla en local:

```sh
npm ci
npx playwright-core install chromium
npm run test:browser
```

## Licencia

El código del proyecto se publica bajo la [licencia ISC](LICENSE).
