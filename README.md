# la_hormiga
desarrollo
Sistema de Reportes y Monitoreo de Incidentes
Este proyecto es una plataforma web para el reporte y monitoreo de incidentes en un mapa interactivo. Los usuarios pueden registrarse, iniciar sesión y marcar ubicaciones de incidentes que se guardan en una base de datos. Los reportes se eliminan automáticamente después de 2 horas para mantener la información actualizada.
Misión y Visión del Proyecto
El proyecto se enmarca en la visión de "Ser la plataforma líder a nivel nacional en soluciones de comunicación inclusiva, eliminando por completo las barreras entre las personas sordas y oyentes". Su misión es "conectar atravesando la barrera entre las personas con discapacidad auditiva y comunicativa por medio de nuestro traductor...".
________________________________________
Características Principales
•	Autenticación de Usuarios: Registro y login seguro con JSON Web Tokens (JWT) para proteger las rutas de la aplicación.
•	Mapa Interactivo: Visualización de ubicaciones en un mapa interactivo.
•	Reporte de Incidentes: Los usuarios pueden hacer clic en el mapa para reportar un incidente, guardando la ubicación y una descripción.
•	Persistencia de Datos: Los reportes de incidentes se guardan en una base de datos de MongoDB Atlas.
•	Datos Temporales: Los reportes de incidentes se eliminan automáticamente de la base de datos a las 2 horas de su creación, manteniendo el mapa limpio y relevante.
•	Interfaz de Usuario: Incluye un panel de chatbot y un panel educativo para brindar información adicional al usuario.
________________________________________
Tecnologías Utilizadas
Frontend
•	HTML, CSS, JavaScript: Base del desarrollo web.
•	Leaflet.js: Librería de código abierto para mapas interactivos.
Backend
•	Node.js: Entorno de ejecución de JavaScript del lado del servidor.
•	Express.js: Framework de Node.js para la creación de la API.
•	MongoDB Atlas: Base de datos NoSQL en la nube.
•	Bcryptjs: Para el cifrado de contraseñas de usuario.
•	Jsonwebtoken (JWT): Para la autenticación y gestión de sesiones.
•	cors: Para permitir peticiones de origen cruzado desde el frontend.
•	dotenv: Para la gestión de variables de entorno.
•	mongoose: Para la conexión y modelado de datos en MongoDB.
•	node-cron: Para la programación de tareas (aunque en este proyecto se usa el método expires de Mongoose).
________________________________________
Instalación y Configuración
Sigue estos pasos para poner en marcha el proyecto en tu máquina local:
1.	Clonar el repositorio:
Bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>
2.	Instalar dependencias:
Bash
npm install
3.	Configurar las variables de entorno: Crea un archivo llamado .env en la raíz de tu proyecto y añade las siguientes variables.
4.	PORT=3000
5.	MONGODB_URI="<TU_CADENA_DE_CONEXION_DE_MONGO_ATLAS>"
6.	JWT_SECRET="<UNA_CADENA_ALEATORIA_PARA_EL_JWT>"
o	MONGODB_URI: Ve a tu clúster en MongoDB Atlas, haz clic en Connect > Drivers y copia tu cadena de conexión.
o	JWT_SECRET: Escribe cualquier cadena de texto aleatoria y segura.
7.	Iniciar el servidor:
Bash
nodemon server.js
Si no tienes nodemon, puedes instalarlo globalmente con npm install -g nodemon o ejecutar el servidor con node server.js.
________________________________________
Uso de la Aplicación
1.	Asegúrate de que el servidor esté en ejecución.
2.	Abre el archivo public/index.html en tu navegador.
3.	Regístrate con un nuevo usuario o inicia sesión si ya tienes una cuenta.
4.	Serás redirigido al mapa (map.html).
5.	Haz clic en cualquier punto del mapa para abrir el formulario de reporte de incidentes.
6.	Completa los datos y haz clic en "Reportar". Si todo está bien, aparecerá un marcador en el mapa que será visible para todos los usuarios.
________________________________________
Estructura del Proyecto
tu-proyecto/
├── node_modules/
├── public/
│   ├── index.html
│   ├── map.html
│   ├── style.css
│   └── (otros archivos frontend)
├── models/
│   ├── User.js
│   └── Report.js  (opcional, si lo tienes en un archivo separado)
├── .env
├── package.json
├── server.js
└── README.md
