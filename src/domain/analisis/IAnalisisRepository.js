// src/domain/analisis/IAnalisisRepository.js
// Puerto (interfaz) — operaciones de análisis financiero

class IAnalisisRepository {
    async getActiveFormulas()                           { throw new Error('Not implemented'); }
    async getCooperativasConFechaCorte()                { throw new Error('Not implemented'); }
    async getSaldosPorRucYFecha(ruc, fechaCorte)        { throw new Error('Not implemented'); }
    async guardarAnalisis(analisisData)                 { throw new Error('Not implemented'); }
    async guardarAnalisisSeparado(usuario, resultados)  { throw new Error('Not implemented'); }
    async buscarAnalisisPorCedula(cedula)               { throw new Error('Not implemented'); }
    async buscarHistorialPorCedula(cedula, periodo, pagination) { throw new Error('Not implemented'); }
}

module.exports = IAnalisisRepository;
