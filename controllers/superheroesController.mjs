import { validationResult } from 'express-validator';
import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    actualizarSuperheroe,
    eliminarSuperheroePorNombre,
    agregarSuperheroe,
    editarSuperheroe,
    eliminarSuperheroe
} from '../services/superheroesService.mjs';

import {
    renderizarSuperheroe

} from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);

        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superheroe no encontrado'});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener el superheroe', error: error.message});
    }
}

//Renderiza dashboard
export async function obtenerTodosLosSuperheroesController(req, res) {
  try {
    const heroes = await obtenerTodosLosSuperheroes();
    res.render('dashboard', { heroes });
  } catch (error) {
    res.status(500).send({
      mensaje: 'Error al obtener los superhéroes',
      error: error.message
    });
  }
}


//PUT - Actualizar por ID
export async function actualizarSuperheroeController(req, res) {
    try {
      const { id } = req.params;
      const atributos = req.body;

      console.log('Datos recibidos para actualizar:', atributos);
  
      const actualizado = await actualizarSuperheroe(id, atributos);
  
      if (!actualizado) {
        return res.status(404).json({ mensaje: 'Superhéroe no encontrado' });
      }
  
      const superheroeFormateado = renderizarSuperheroe(actualizado);
      res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: superheroeFormateado });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
  }

//Borrar por nombre
export async function eliminarSuperheroePorNombreController(req, res) {
    try {
      const { nombreSuperHeroe } = req.params;
  
      const superheroe = await eliminarSuperheroePorNombre(nombreSuperHeroe);
  
      if (!superheroe) {
        return res.status(404).send({ mensaje: 'Superhéroe no encontrado por nombre' });
      }
  
      const superheroeFormateado = renderizarSuperheroe(superheroe);
      res.status(200).json({ mensaje: 'Superhéroe eliminado por nombre correctamente', data: superheroeFormateado });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al borrar el superhéroe', error: error.message });
    }
  }

  //Método para agregar un superhéroe
export async function agregarSuperheroeController(req, res) {
  try{
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(400).json({ errors: errores.array() });
    }
    const nuevoHeroe = await agregarSuperheroe(req.body);

    //redirigimos al dashboard
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.redirect('/api/dashboard');
    }
    res.status(201).json({ mensaje: 'Superhéroe agregado correctamente', heroe: nuevoHeroe });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al agregar superhéroe", error: error.message });
  }
}


//Formulario agregar
export async function mostrarFormularioAgregar(req, res) {
  try {
    res.render("addSuperhero", { errors: [] });
  } catch (error) {
    return res.status(500).send({
      mensaje: "Error al cargar el formulario",
      error: error.message
    });
  }
}


// Método para editar superhéroe
export async function editarSuperheroeController(req, res) {
  try {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(400).json({ errors: errores.array() });
    }

    const id = req.params.id;
    const datosActualizados = { ...req.body };

    // Convertir 'poderes' de string a array si viene como string
    if (datosActualizados.poderes && typeof datosActualizados.poderes === 'string') {
      datosActualizados.poderes = datosActualizados.poderes
        .split(',')
        .map(p => p.trim())
        .filter(p => p.length > 0);
    }

    const heroeActualizado = await editarSuperheroe(id, datosActualizados);

    if (!heroeActualizado) {
      return res.status(404).json({ mensaje: "Superhéroe no encontrado" });
    }

    // Redirigir al dashboard si viene de un formulario HTML
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.redirect("/api/dashboard");
    }

    return res.status(200).json({
      mensaje: "Superhéroe actualizado correctamente",
      heroe: heroeActualizado
    });

  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al actualizar superhéroe",
      error: error.message
    });
  }
}

// Formulario de edición
export async function mostrarFormularioEditar(req, res) {
  try {
    const { id } = req.params;
    const heroe = await obtenerSuperheroePorId(id);
    if (!heroe) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });

    res.render('editSuperhero', { heroe, errors: [] });
  } catch (err) {
    res.status(500).send({ mensaje: 'Error al cargar el formulario', error: err.message });
  }
}

//metodo eliminar
export async function eliminarSuperheroeController(req, res) {
  try {
    const id = req.params.id;
    const eliminado = await eliminarSuperheroe(id);

    if (!eliminado) {
      return res.status(404).json({ mensaje: "Superhéroe no encontrado" });
    }

    // Si viene desde un formulario HTML (EJS)
    
      return res.redirect('/api/dashboard');

  } catch (error) {
    return res.status(500).json({ mensaje: "Error al eliminar", error: error.message });
  }
}
