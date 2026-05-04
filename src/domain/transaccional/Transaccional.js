// src/domain/transaccional/Transaccional.js
// Entidad de dominio — sin dependencias de framework

class Transaccional {
    constructor({ fecha_corte, segmento, ruc, razon_social, cuenta, descripcion_cuenta, saldo }) {
        this.fecha_corte      = fecha_corte  || new Date();
        this.segmento         = segmento     ? segmento.trim().toLowerCase() : 'general';
        this.ruc              = ruc          ? ruc.trim().replace(/"/g, '') : '';
        this.razon_social     = razon_social ? razon_social.trim().toUpperCase() : '';
        this.cuenta           = cuenta       ? cuenta.trim() : '';
        this.descripcion_cuenta = descripcion_cuenta ? descripcion_cuenta.trim().toUpperCase() : '';
        this.saldo            = saldo !== undefined ? saldo : '0';
    }

    validate() {
        if (!this.ruc || !/^(\d{10}|\d{13})$/.test(this.ruc)) {
            throw new Error('El RUC debe tener 10 o 13 dígitos numéricos');
        }
        if (!this.razon_social || this.razon_social.length < 3) {
            throw new Error('La razón social es obligatoria (mínimo 3 caracteres)');
        }
        if (!this.cuenta || this.cuenta.length < 5) {
            throw new Error('El número de cuenta es obligatorio (mínimo 5 caracteres)');
        }
        if (!this.descripcion_cuenta || this.descripcion_cuenta.length < 3) {
            throw new Error('La descripción de cuenta es obligatoria');
        }
    }
}

module.exports = Transaccional;
