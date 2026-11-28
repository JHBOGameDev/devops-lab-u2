# Laboratorio técnico U2 – CI con GitHub Actions y CD con Jenkins

Fundamentos DevOps · Universidad de La Sabana · 2026

Aplicación web mínima (Node.js + Express) con dos pipelines:

- **CI** en GitHub Actions: se ejecuta solo con cada `push` o `pull request` a `main`.
- **CD** en Jenkins: construye la imagen Docker y la publica en DockerHub (definición de stages).

## Flujo CI/CD

```mermaid
flowchart LR
    A[Desarrollador<br/>git push / PR] --> B[GitHub Actions: CI]
    B --> B1[Checkout]
    B1 --> B2[npm ci]
    B2 --> B3[npm test + cobertura]
    B3 --> B4[SonarCloud<br/>análisis estático]
    B4 --> B5[Trivy<br/>vulnerabilidades]
    B5 --> C[Jenkins: CD]
    C --> C1[Clonar repo]
    C1 --> C2[docker build]
    C2 --> C3[docker push<br/>DockerHub]
```

## Estructura del repositorio

| Archivo | Función |
|---|---|
| `app.js`, `server.js` | Aplicación Express (`/` y `/health`) |
| `app.test.js` | Pruebas unitarias con Jest y Supertest |
| `.github/workflows/ci.yml` | Pipeline de CI |
| `Jenkinsfile` | Pipeline de CD (3 stages) |
| `Dockerfile` | Empaquetado de la aplicación |
| `sonar-project.properties` | Configuración de SonarCloud |

## Pipeline CI (`ci.yml`)

Se dispara con `push` y `pull_request` sobre `main`. Pasos:

1. **Checkout** del código.
2. **Configurar Node.js 20** con caché de npm.
3. **Instalar dependencias** (`npm ci`).
4. **Ejecutar pruebas** con cobertura (`npm test`).
5. **Análisis estático con SonarCloud** (se activa cuando existe el secreto `SONAR_TOKEN`).
6. **Escaneo con Trivy** de dependencias y configuración (severidad HIGH y CRITICAL).

## Pipeline CD (`Jenkinsfile`)

| Stage | Acción |
|---|---|
| Clonar repositorio | `checkout scm` |
| Construir imagen Docker | `docker build` con etiquetas `BUILD_NUMBER` y `latest` |
| Publicar imagen en DockerHub | `docker login` con credenciales de Jenkins y `docker push` |

El bloque `post` cierra sesión en el registro y deja mensajes de éxito o fallo.

## Herramientas utilizadas y justificación

| Herramienta | Fase del ciclo | Justificación |
|---|---|---|
| Git / GitHub | Código y versionado | Repositorio central y disparador de los pipelines |
| GitHub Actions | CI | Sin infraestructura que administrar, integrado con el repositorio |
| Jest + Supertest | Pruebas | Estándar en Node.js, pruebas de API sin levantar servidor |
| SonarCloud | Calidad / seguridad | Análisis estático gratuito para repos públicos |
| Trivy | Seguridad | Detecta vulnerabilidades en dependencias y configuración |
| Docker | Empaquetado | Imagen inmutable y reproducible entre ambientes |
| Jenkins | CD | Orquestación administrable y extensible del despliegue |
| DockerHub | Registro | Registro público y simple para publicar la imagen |

## Cómo configurarlo

### GitHub Actions
1. Crea el repositorio y sube estos archivos.
2. En SonarCloud, importa el repo, copia la organización y la clave del proyecto en `sonar-project.properties`.
3. En GitHub: *Settings → Secrets and variables → Actions → New repository secret* y crea `SONAR_TOKEN`.
4. Haz un push a `main` y revisa la pestaña **Actions**.

### Jenkins
1. Crea una credencial *Username with password* con id `dockerhub-credentials`.
2. Cambia `TU_USUARIO` en el `Jenkinsfile` por tu usuario de DockerHub.
3. Crea un job *Pipeline from SCM* apuntando a este repositorio.
4. El agente de Jenkins necesita Docker instalado.

### Ejecución local
```bash
npm install
npm test
npm start          # http://localhost:8080
docker build -t devops-lab-u2 .
docker run -p 8080:8080 devops-lab-u2
```

## Evidencias

_Agrega aquí las capturas:_

- [ ] GitHub Actions con el pipeline en verde
- [ ] Reporte de SonarCloud
- [ ] Resultado del escaneo de Trivy
- [ ] Jenkins con los stages ejecutados (o la definición del Jenkinsfile)

## Cambios frente al diseño de arquitectura

_Si cambiaste alguna herramienta respecto a tu diseño, explica aquí qué cambió y por qué._

## Reflexión

_Dos o tres párrafos: qué automatiza el pipeline, qué errores evita y qué mejorarías (por ejemplo, desplegar a Cloud Run o Kubernetes en la Unidad 3)._
