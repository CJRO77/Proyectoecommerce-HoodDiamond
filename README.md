
# 🧢 Hood & Diamond

E-commerce de gorras deportivas desarrollado con React, Node.js, Express y MongoDB Atlas.

## 📖 Descripción

Hood & Diamond es una aplicación web de comercio electrónico desarrollada como proyecto de formación en programación.

Permite explorar un catálogo de gorras deportivas, consultar sus características, administrar un carrito de compras y realizar pedidos mediante un proceso de checkout.

El proyecto utiliza una arquitectura Full Stack, con React para el frontend, Node.js y Express para el backend, y MongoDB Atlas como base de datos.

## 🚀 Tecnologías utilizadas

### Frontend
- React 19
- JavaScript (ES6+)
- Vite
- React Router DOM
- Bootstrap 5
- React Bootstrap
- CSS3
- SweetAlert2
- React Icons

### Backend
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- CORS
- Dotenv

## ✨ Funcionalidades

- Catálogo de 19 productos.
- Filtrado de productos por categorías.
- Vista detallada de cada producto.
- Visualización de descripciones, precios y disponibilidad.
- Carrito de compras con persistencia en localStorage.
- Incremento y disminución de cantidades.
- Eliminación de productos del carrito.
- Control y actualización del stock mediante el backend.
- Checkout con validación de datos del comprador.
- Selección del método de pago.
- Registro de órdenes en MongoDB Atlas.
- API REST para gestionar productos y órdenes.
- Diseño responsive para diferentes tamaños de pantalla.
- Alertas y mensajes de confirmación mediante SweetAlert2.

## 🗂️ Categorías de productos

- Béisbol.
- Automovilismo.
- Baloncesto.

## 📂 Estructura del proyecto

```text
Proyectoecommerce-HoodDiamond/
│
├── backend/
│   ├── models/
│   │   ├── Productos.js
│   │   └── Orden.js
│   ├── server.js
│   ├── cargarDatos.js
│   ├── productos.json
│   ├── package.json
│   └── .env.example
│
├── public/
│   └── imgs/
│
├── src/
│   ├── components/
│   ├── service/
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── package.json
└── README.md
```

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/CJRO77/Proyectoecommerce-HoodDiamond.git
```

### 2. Instalar dependencias del frontend

Desde la carpeta principal:

```bash
npm install
```

### 3. Instalar dependencias del backend

```bash
cd backend
npm install
```

## 🌐 Configuración de MongoDB Atlas

Dentro de la carpeta `backend` se encuentra el archivo `.env.example`.

Crear un archivo `.env` a partir de esa plantilla:

```bash
cp .env.example .env
```

Configurar la conexión a MongoDB Atlas:

```env
MONGO_URI=mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/hooddiamond
```

Reemplazar los datos de ejemplo por las credenciales y la dirección de conexión correspondientes.

**Importante:** el archivo `.env` contiene información privada y no debe subirse al repositorio. El archivo `.env.example` funciona como plantilla de configuración.

## ▶️ Ejecución del proyecto

### Backend

Desde la carpeta `backend`:

```bash
npm start
```

Servidor disponible en:

http://localhost:3000

### Frontend

Desde la carpeta principal:

```bash
npm run dev
```

Aplicación disponible en:

http://localhost:5173

## 🔗 Endpoints de la API

### Productos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/productos` | Obtener todos los productos |
| GET | `/productos/:id` | Obtener un producto por ID |
| POST | `/productos` | Crear un producto |
| PUT | `/productos/:id` | Actualizar un producto |
| DELETE | `/productos/:id` | Eliminar un producto |

### Órdenes

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/ordenes` | Registrar una nueva orden |
| GET | `/ordenes` | Consultar las órdenes registradas |

## 🗄️ Base de datos

La aplicación utiliza MongoDB Atlas para almacenar la información de los productos y las órdenes de compra.

La conexión y las operaciones sobre la base de datos se realizan mediante Mongoose.

El archivo `productos.json` contiene los datos iniciales del catálogo. El script `cargarDatos.js` permite actualizar las descripciones de los productos existentes sin reemplazar sus demás campos.

## 👨‍💻 Autor

**Carlos Jonathan Rodriguez Osorio**

Proyecto desarrollado como parte de mi formación en desarrollo Full Stack.

## 📄 Licencia

Todos los derechos reservados. Este proyecto es de uso personal y no está autorizado su uso, copia o distribución sin permiso expreso del autor.
