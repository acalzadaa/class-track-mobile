# attendance-local-first-expo

## El caso de negocio

**El problema:** La Universidad Anáhuac quería una forma de controlar la
asistencia de sus alumnos, pero la conectividad dentro de las instalaciones
(salones, edificios distintos, zonas con señal débil) no era confiable —
cualquier solución que dependiera de conexión constante iba a fallar en el
momento exacto en que se necesita registrar asistencia.

**La restricción real:** La universidad no tenía presupuesto asignado para
un proyecto de este tipo. Cualquier solución tenía que probarse como
experimento de bajo costo antes de pedir inversión formal.

**La decisión:** Construí un demo con arquitectura local-first: la app
(Expo/React Native) escribe primero en una base de datos SQLite local en el
dispositivo, funcionando completamente sin conexión, y sincroniza después
con un backend en FastAPI + PostgreSQL cuando hay señal disponible. Esto
elimina el punto de falla más común en apps de asistencia en campus:
depender de internet en el momento exacto del registro.

**El resultado:** El proyecto no continuó — la universidad no contaba con
presupuesto para llevarlo a producción. Pero el experimento validó el patrón
local-first como solución viable y de bajo costo para instituciones con
conectividad poco confiable, un patrón que sigo usando como referencia en
proyectos similares.

**Por qué importa:** No todo proyecto necesita presupuesto grande para
validar si una arquitectura funciona. A veces el experimento correcto cuesta
una fracción de lo que costaría construir directo en producción — y el
aprendizaje se queda contigo aunque el proyecto específico no avance.

---

# Class Track Mobile

## Description

This is the mobile app for the ClassTrack system

## Tech Stack
- Node.js https://nodejs.org/es/download
- React Native + Expo Framework https://docs.expo.dev/
- Typescript
- Drizzle + Drizzlekit + Sqlite (local-first approach)
- OpenApi codegen (to generate fetch clients)
- Java 17 for Android build (don't use 20+ java versions, the build will fail)

## SDKMAN

- to standarinze the java version needed by expo 54, I use sdkman
- install sdkman: **https://sdkman.io/install/**
- type:


```bash
sdk env
```

- this will set the version needed to the one specified in .sdkmanrc


```code
# Enable auto-env through the sdkman_auto_env config
# Add key=value pairs of SDKs to use below
java=17.0.17-tem
```

- if it doesn't exist type:

```bash
sdk env install
```

## Start

first you need to install the dependencies, I use pnpm, so type:

```bash
pnpm install
```

and then to start the project type:

```bash
pnpm run expo run:android
```
