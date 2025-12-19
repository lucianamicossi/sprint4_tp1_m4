import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }

    async obtenerTodos() {
        return await SuperHero.find({});
    }

    async crear(datos) {
        return await SuperHero.create(datos);
      }
    
    /**async actualizar(id, atributos) {
      return await SuperHero.findByIdAndUpdate(id, atributos, { new: true });
      } **/
    
    async eliminarPorId(id) {
      return await SuperHero.findByIdAndDelete(id);
      }
      
    async obtenerPorNombre(nombre) {
      return await SuperHero.findOne({ nombreSuperHeroe: nombre });
    }
    
    async eliminarPorNombre(nombre) {
        return await SuperHero.findOneAndDelete({ nombreSuperHeroe: nombre});
      }     

      async editarPorId(id, datos) {
        return await SuperHero.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
    }
}

export default new SuperHeroRepository();