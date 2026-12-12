# Pastelería Mil Sabores

Tienda online de la pastelería Mil Sabores: catálogo con filtros, carrito, checkout con boleta, perfil con beneficios y panel de administración por roles.

Proyecto de la asignatura DSY1104 Desarrollo Full Stack II (Duoc UC), hecho por Javier Herrera y Simón Ojeda. Profesor: Freddy Campos Orellana.

| Parte | Tecnología | Repositorio |
| --- | --- | --- |
| Frontend | React 19 + Vite, React Router 7, Bootstrap 5 | [mil-sabores](https://github.com/javherrerae/mil-sabores) (este repositorio, carpeta `pasteleria-react/`) |
| Backend | Spring Boot 4.2 (Java 21), Spring Security + JWT, JPA | [mil-sabores-backend](https://github.com/javherrerae/mil-sabores-backend) |
| Base de datos | MySQL (XAMPP) | Script en `mil-sabores-backend/database/mil_sabores.sql` |

## Funcionalidades

### Tienda (pública)

- Catálogo cargado desde la API, con filtros por categoría, forma, tamaño y dieta, opción "solo ofertas" y buscador.
- Detalle de producto con stock disponible.
- Carrito persistente (localStorage) con cantidades, subtotal y contador en el encabezado.
- Blog, preguntas frecuentes, guía de porciones, quiénes somos y contacto.

### Clientes (con sesión)

- Registro e inicio de sesión con token JWT (dura 1 hora y se renueva solo).
- Perfil editable con beneficios: 50 % para mayores de 50 años, 10 % con el código `FELICES50`, beneficio estudiante con correo Duoc.
- Checkout con datos de envío, entrega a domicilio ($3.990) o retiro en tienda, y pago simulado.
- Boleta de compra exitosa, página de pago rechazado e historial en *Mis pedidos*.

### Panel de administración

| Sección | ADMIN | VENDEDOR |
| --- | --- | --- |
| Dashboard | Sí | No |
| Órdenes | Sí | Sí |
| Productos | Crear, editar y eliminar | Solo ver |
| Categorías | Sí | No |
| Usuarios | Sí | No |

## Requisitos

- Node.js 20 o superior y npm
- Java 21 (el backend trae Maven Wrapper, no hace falta instalar Maven)
- XAMPP con MySQL en el puerto 3306 (usuario `root`, sin contraseña)
- Google Chrome (para ejecutar las pruebas con Karma)

## Puesta en marcha

### 1. Base de datos

1. Abrir XAMPP e iniciar MySQL.
2. En phpMyAdmin (`http://localhost/phpmyadmin`) importar `database/mil_sabores.sql` del repositorio del backend.
   Crea la base `mil_sabores` con 3 categorías, 6 productos y el usuario administrador.

### 2. Backend

```bash
git clone https://github.com/javherrerae/mil-sabores-backend.git
cd mil-sabores-backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

La API queda en `http://localhost:8080/api/v1` y Swagger en `http://localhost:8080/swagger-ui.html`.

### 3. Frontend

```bash
git clone https://github.com/javherrerae/mil-sabores.git
cd mil-sabores/pasteleria-react
npm install
npm run dev
```

Abrir `http://localhost:5173`.

> El backend solo acepta peticiones desde `http://localhost:5173` (CORS). Si Vite abre otro puerto, cerrar el proceso que ocupa el 5173.

### Usuario de prueba

| Rol | Correo | Contraseña |
| --- | --- | --- |
| ADMIN | `admin@milsabores.cl` | `admin123` |

Los clientes se crean desde Registrarse. Los vendedores los crea el administrador en la sección Usuarios del panel.

### Pago simulado

El checkout es una demostración académica: no uses datos reales.
- Tarjeta de 16 dígitos, vencimiento `MM/AA`, CVV de 3 dígitos.
- Una tarjeta que termina en `0000` simula un pago rechazado.
- Ejemplo aprobado: `4242 4242 4242 4242`, `12/28`, `123`.

## Pruebas

Las pruebas unitarias usan Jasmine y corren con Karma en Chrome sin interfaz; Istanbul genera el informe de cobertura.

```bash
cd pasteleria-react
npm test             # una pasada
npm run test:watch   # se vuelve a ejecutar al guardar
```

El informe de cobertura queda en `pasteleria-react/coverage/html/index.html`.

Hay 42 pruebas en 9 archivos (`src/tests/*.spec.jsx`) y todas pasan. Cubren componentes (props, estado, eventos), el carrito, las llamadas a la API con `fetch` simulado y la sesión con JWT. Cobertura del 9 de diciembre de 2026: 81,04 % de sentencias, 76,47 % de ramas, 88,09 % de funciones y 81,94 % de líneas. El detalle está en el documento de cobertura de testing.

En Windows, si PowerShell bloquea `npm`, usa `npm.cmd test`.

## Estructura del frontend

```
pasteleria-react/
├── public/img/            Imágenes de productos, logos e íconos
├── src/
│   ├── App.jsx            Rutas (React Router) y revisión del token cada minuto
│   ├── main.jsx           Punto de entrada
│   ├── Pages/             Una vista por ruta (Catalogo, Carrito, Checkout, Admin*, ...)
│   ├── components/        Piezas reutilizables (ProductoCard, CarritoItem, RutaProtegida, ...)
│   ├── hooks/             useFetch (datos de la API) y useSesion (usuario y rol)
│   ├── data/              api.js (URL base), carrito.js (localStorage) y llamadas a la API
│   ├── lib/auth.js        Login, registro, perfil, token y fetchConToken
│   ├── css/               Estilos propios y Bootstrap
│   └── tests/             Pruebas Jasmine (*.spec.jsx)
├── karma.conf.cjs         Configuración de Karma, webpack y cobertura
└── package.json
```

La carpeta raíz conserva el sitio original en HTML, CSS y JavaScript (primera entrega) y `documentacion/` guarda el ERS y las planillas de requerimientos.

## API

| Recurso | Endpoints principales |
| --- | --- |
| Autenticación | `POST /auth/registro`, `POST /auth/login`, `POST /auth/refresh` |
| Productos | `GET /productos`, `GET /productos/{id}`, `POST`, `PUT`, `DELETE` (ADMIN) |
| Categorías | `GET /categorias`, `POST`, `PUT`, `DELETE` (ADMIN) |
| Usuarios | `GET/PUT /usuarios/perfil`, CRUD `/usuarios` (ADMIN) |
| Boletas | `POST /boletas`, `GET /boletas/mias`, `GET /boletas` (ADMIN, VENDEDOR) |

El detalle de cada endpoint está en la documentación de la API y en Swagger.

## Documentación

- ERS v2.0 (Especificación de Requisitos de Software)
- Documento de cobertura de testing (Evaluación 2)
- Documentación de la API
- Manual de usuario

## Alcance académico

- El pago es simulado: no hay pasarela real y solo se guardan los últimos 4 dígitos de la tarjeta.
- El formulario de contacto y la recuperación de contraseña validan los datos y no envían correos.
- La clave para firmar los tokens está en `application.properties` para facilitar la evaluación; en producción iría en una variable de entorno.
