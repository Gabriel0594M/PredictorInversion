// src/domain/formula/Formula.js
// Entidad de dominio — sin dependencias de framework

class Formula {
    constructor({ CODIGO_FORMULA, NOMBRE_FORMULA, FORMULA, DESCRIPCION_FORMULA, PESO, VALOR_IDEAL, SEÑAL_ALERTA }) {
        this.CODIGO_FORMULA      = CODIGO_FORMULA      ? CODIGO_FORMULA.toUpperCase().trim() : '';
        this.NOMBRE_FORMULA      = NOMBRE_FORMULA      ? NOMBRE_FORMULA.trim() : '';
        this.FORMULA             = FORMULA             ? FORMULA.trim() : '';
        this.DESCRIPCION_FORMULA = DESCRIPCION_FORMULA ? DESCRIPCION_FORMULA.trim() : '';
        this.PESO                = PESO !== undefined   ? PESO : 1;
        this.VALOR_IDEAL         = VALOR_IDEAL         || '';
        this.SEÑAL_ALERTA        = SEÑAL_ALERTA        || '';
    }

    validate() {
        if (!this.CODIGO_FORMULA || this.CODIGO_FORMULA.length < 6) {
            throw new Error('CODIGO_FORMULA es obligatorio (mínimo 6 caracteres)');
        }
        if (!this.NOMBRE_FORMULA) {
            throw new Error('NOMBRE_FORMULA es obligatorio');
        }
        if (!this.FORMULA) {
            throw new Error('FORMULA es obligatoria');
        }
    }
}

module.exports = Formula;
