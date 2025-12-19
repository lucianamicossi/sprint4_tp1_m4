export class IRepository {
    obtenerPorId(id) {
        throw new Error("Metodo 'obtenerPorId()' no implementado");
    }

    crear() {
        throw new Error("Método 'crear()' no implementado")
    }

    actualizar(id, atributos) {
        throw new Error("Método 'actualizar()' no implementado")
      }

    eliminarPorId(id) {
        throw new Error("Método 'eliminarPorId()' no implementado")
      }

    eliminarPorNombre(nombre) {
        throw new Error("Método 'eliminarPorNombre()' no implementado")
      }
}

export default IRepository;