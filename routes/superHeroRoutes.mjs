import express from 'express';
import { validacionesSuperheroe, convertirPoderesAArray } from '../middlewares/validacionesSuperheroe.mjs';
import {
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    actualizarSuperheroeController,
    eliminarSuperheroePorNombreController,
    agregarSuperheroeController,
    mostrarFormularioAgregar,
    mostrarFormularioEditar,
    editarSuperheroeController,
    eliminarSuperheroeController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

// Dashboard
router.get('/dashboard', obtenerTodosLosSuperheroesController);

// AGREGAR
router.get('/heroes/agregar', mostrarFormularioAgregar);
router.post('/heroes/agregar', convertirPoderesAArray, validacionesSuperheroe, agregarSuperheroeController);

// RUTAS DE ELIMINAR (ID y nombre)
router.delete('/heroes/eliminar/:id', eliminarSuperheroeController);
router.delete('/heroes/nombre/:nombreSuperHeroe', eliminarSuperheroePorNombreController);

// EDITAR
router.get('/heroes/:id/editar', mostrarFormularioEditar);
router.put('/heroes/:id/editar', convertirPoderesAArray, validacionesSuperheroe, editarSuperheroeController);

// RUTAS DE OBTENER
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes', obtenerTodosLosSuperheroesController);

// ACTUALIZAR 
router.put('/heroes/:id', actualizarSuperheroeController);

export default router;