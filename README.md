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
