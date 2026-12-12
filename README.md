# ExamenDesarrolloWeb - Portal Web Institucional

Aplicación web informativa para una institución educativa desarrollada bajo una arquitectura desacoplada: **Laravel (PHP)** como API REST para proveer la información institucional estructurada en formato JSON y **React.js** con **Tailwind CSS** para una interfaz moderna, organizada y responsiva.

## Estructura del Repositorio

* `/backend-laravel`: Servicio API REST en PHP/Laravel que organiza y expone los datos institucionales mediante rutas y servicios (sin persistencia en base de datos).
* `/frontend-react`: Aplicación cliente desarrollada en React.js + Vite que consume la API y renderiza las secciones del portal.

## Apartados Implementados

1. **Página de Inicio:** Presentación institucional, eslogan, imagen destacada y descripción general.
2. **Menú de Navegación:** Barra superior fija con desplazamiento suave entre secciones y menú adaptable para dispositivos móviles.
3. **Sección Institucional:** Misión, visión e historia de la institución.
4. **Oferta Académica:** Presentación de carreras disponibles con duración, imagen y descripción.
5. **Galería Institucional:** Cuadrícula visual con fotografías de las instalaciones.
6. **Contacto:** Dirección, correo electrónico, horarios de atención y teléfonos institucionales.

## Requisitos Previos

* PHP >= 8.2 y Composer
* Node.js >= 18 y NPM

## Instrucciones de Ejecución Local

### 1. Levantar el Backend (Laravel)
```bash
cd backend-laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```
El servidor backend quedará activo en `http://127.0.0.1:8000` (Endpoint de datos: `http://127.0.0.1:8000/api/institucion`).

### 2. Levantar el Frontend (React)
En una nueva terminal:
```bash
cd frontend-react
npm install
npm run dev
```
La aplicación web estará disponible en `http://localhost:5173`.
