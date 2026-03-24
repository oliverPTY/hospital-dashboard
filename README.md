Sistema web para visualizar pacientes internados por sala en tiempo real, diseñado para pantallas tipo TV/monitor.

---

## 🚀 Tecnologías utilizadas

### Frontend
- Angular
- SCSS
- Nginx (para servir en Docker)

### Backend
- NestJS
- API REST
- Datos mock en memoria

### DevOps
- Docker
- Docker Compose

---

## 🤖 Uso de Inteligencia Artificial

Este proyecto hace uso de herramientas de IA como parte del proceso de desarrollo:

### 🎨 Frontend (UI)
- Se utilizó **Figma Make (IA)** para generar y definir el diseño visual del dashboard.
- Se realizaron ajustes manuales para mejorar:
  - legibilidad en pantallas grandes (TV)
  - spacing y jerarquía visual
  - consistencia de estilos

### 🧠 Backend (Datos y lógica)
- Se utilizó IA para:
  - generar datos ficticios de pacientes
  - estructurar servicios mock

### ⚙️ Apoyo general
- Se utilizó IA (ChatGPT) para:
  - configuración de Docker

👉 Todo el código fue revisado y ajustado manualmente.

---

## 📦 Estructura del proyecto

- docker-compose.yml
- hospital-nacional-frontend/
- hospital-nacional-backend/3

## 🧪 Funcionalidades principales

- Listado de pacientes por sala
- Filtros:
  - búsqueda por nombre
  - doctor
  - habitación
  - estado
- Ordenamiento
- Paginación
- Auto cambio de página (modo TV)
- Manejo de estados:
  - loading
  - error
  - empty

---

## 🐳 Ejecutar con Docker

#### 1. Clonar el repositorio

```
git clone https://github.com/oliverPTY/hospital-dashboard.git
```

```
- cd hospital-dashboard
```

---

### 2. Ejecutar el proyecto

```
docker-compose up --build
```

---

### 3. Acceder

- Frontend:  
  http://localhost:4200

- Backend API:  
  http://localhost:3000/api/v1

---

## 🔑 Endpoints principales


- GET /api/v1/rooms
- GET /api/v1/patients/:roomId
- POST /api/v1/auth/login
- GET /api/v1/doctor


---

## ⚠️ Notas

- No se utiliza base de datos real (datos en memoria)
- Proyecto enfocado en UX/UI y arquitectura
- Optimizado para pantallas grandes (TV / dashboards)

---

## 🧠 Decisiones técnicas

- Se utilizó arquitectura simple pero escalable
- Se centralizó el consumo de API en el frontend
- Se priorizó:
  - claridad
  - mantenibilidad
  - experiencia visual

---

## 👨‍💻 Autor

Oliver Aparicio
