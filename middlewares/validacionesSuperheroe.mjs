import { body } from "express-validator";

// Middleware para convertir 'poderes' string a array antes de la validación
export const convertirPoderesAArray = (req, res, next) => {
  if (req.body.poderes && typeof req.body.poderes === 'string') {
    req.body.poderes = req.body.poderes
      .split(',')
      .map(p => p.trim())
      .filter(p => p.length > 0);
  }
  next();
};

export const validacionesSuperheroe = [
  body('nombreSuperHeroe')
    .trim()
    .notEmpty().withMessage('El nombre del superheroe es requerido')
    .isLength({ min: 3, max: 60 }).withMessage('Debe tener entre 3 y 60 caracteres'),

  body('nombreReal')
    .trim()
    .notEmpty().withMessage('El nombre real es requerido')
    .isLength({ min: 3, max: 60 }).withMessage('Debe tener entre 3 y 60 caracteres'),

  body('edad')
    .trim()
    .notEmpty().withMessage('La edad es requerida')
    .isNumeric().withMessage('La edad debe ser un número')
    .isInt({ min: 0 }).withMessage('Debe ser un número entero positivo'),

  body('poderes')
    .isArray().withMessage('La lista de poderes debe ser un array.')
    .isLength({ min: 1 }).withMessage('La lista de poderes no puede estar vacía.'),

  body('poderes.*')
    .isString().withMessage('Cada poder debe ser una cadena de texto')
    .trim()
    .escape()
    .notEmpty().withMessage('Cada poder no puede estar vacío.')
    .isLength({ min: 3, max: 60 }).withMessage('Cada poder debe tener entre 3 y 60 caracteres'),

    body('poderes')
    .isLength({min: 1}).withMessage('La lista de poderes no puede estar vacía.')

];
