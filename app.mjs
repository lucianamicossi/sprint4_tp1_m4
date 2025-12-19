import express from 'express';
import methodOverride from 'method-override';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { conectarDB } from './config/dbConfig.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs';
import expressLayouts from 'express-ejs-layouts';

// Cargar variables de entorno
dotenv.config();

//Rutas absolutas de EJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname( __filename );

const app = express();
const PORT = process.env.PORT || 3000;

//ejs y layouts
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

//MIddleware para parsear JSON y formuarios
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware para servir archivos estáticos (CSS, JS, imágenes)
app.use(express.static('public'));

//Method-override
app.use(methodOverride('_method'));

//Conexion a MongoDB
conectarDB();

// Ruta principal
app.get('/', (req, res) => { 
    res.render('index', { title: 'Página Principal'});
});
//Ruta para la pagina Acerca de
app.get('/about', (req, res) => { 
    res.render('about', { title: 'Acerca de Nosotros' });
});
//Ruta para la pagina de Contacto
app.get('/contact', (req, res) => {  
    res.render('contact', { title: 'Contacto' });
});

//Configuracion de rutas
app.use('/api', superHeroRoutes);

//Manejo de errores para rutas no encontradas
app.use((req, res) => {
    res.status(404).send({ mensaje: "Ruta no encontrada" });
});

//Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

