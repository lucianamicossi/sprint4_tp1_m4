import mongoose from 'mongoose';

const superHeroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true},
    edad: { type: Number, min: 0},
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: { type: Array },
    poderes: { type: Array },
    aliados: { type: Array },
    enemigos: { type: Array },
    creador: { type: String },
    createdAt: { type: Date, default: Date.now },
});

const superHero = mongoose.model('SuperHero', superHeroSchema, "Grupo-15");
export default superHero;
