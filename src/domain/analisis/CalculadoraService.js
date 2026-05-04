// src/domain/analisis/CalculadoraService.js
// Servicio de dominio — lógica de evaluación de fórmulas financieras (sin dependencias externas)

class CalculadoraService {

    static evaluarFormulaConTrazabilidad(formulaStr, saldos) {
        if (!formulaStr || typeof formulaStr !== 'string') {
            return {
                resultado: 0,
                formulaEvaluada: formulaStr || '',
                formulaOriginal: formulaStr || ''
            };
        }

        let expresion = formulaStr.trim();
        let formulaConValores = formulaStr.trim();

        const codigosEnFormula = formulaStr.match(/\b\d+\b/g) || [];
        const codigosUnicos = [...new Set(codigosEnFormula)];

        const codigosOrdenados = codigosUnicos
            .filter(codigo => saldos.hasOwnProperty(codigo))
            .sort((a, b) => b.length - a.length);

        const posicionesOcupadas = new Set();

        for (const codigo of codigosOrdenados) {
            const valor = saldos[codigo];
            const regex = new RegExp(`\\b${codigo}\\b`, 'g');
            let match;
            const matches = [];

            while ((match = regex.exec(expresion)) !== null) {
                const inicio = match.index;
                const fin = inicio + match[0].length;
                const charAntes   = inicio > 0             ? expresion[inicio - 1] : '';
                const charDespues = fin < expresion.length ? expresion[fin]         : '';

                if (charAntes === '.' || charDespues === '.') continue;

                let ocupada = false;
                for (let i = inicio; i < fin; i++) {
                    if (posicionesOcupadas.has(i)) { ocupada = true; break; }
                }
                if (!ocupada) matches.push({ inicio, fin });
            }

            for (let i = matches.length - 1; i >= 0; i--) {
                const { inicio, fin } = matches[i];
                const valorFormateado = typeof valor === 'number' && !Number.isInteger(valor)
                    ? `(${valor.toFixed(2)})`
                    : valor;

                expresion =
                    expresion.substring(0, inicio) +
                    valorFormateado +
                    expresion.substring(fin);

                formulaConValores = formulaConValores.replace(
                    new RegExp(`\\b${codigo}\\b`),
                    `(${valor})`
                );

                for (let j = inicio; j < inicio + String(valorFormateado).length; j++) {
                    posicionesOcupadas.add(j);
                }
            }
        }

        const codigosNoEncontrados = codigosUnicos.filter(c => !saldos.hasOwnProperty(c));
        for (const codigo of codigosNoEncontrados) {
            const regex = new RegExp(`\\b${codigo}\\b`, 'g');
            expresion         = expresion.replace(regex, '0');
            formulaConValores = formulaConValores.replace(regex, '(0)');
        }

        try {
            if (!/^[0-9+\-*/().\s]+$/.test(expresion)) {
                throw new Error('Caracteres inválidos en la expresión');
            }
            if (/\d\.\d+\.\d/.test(expresion)) {
                throw new Error('Decimales inválidos en la expresión');
            }

            // eslint-disable-next-line no-new-func
            const resultado = new Function(`return ${expresion}`)();

            return {
                resultado: isFinite(resultado) ? parseFloat(resultado.toFixed(6)) : 0,
                formulaEvaluada: formulaConValores,
                formulaOriginal: formulaStr
            };
        } catch (error) {
            return {
                resultado: 0,
                formulaEvaluada: `ERROR: ${error.message}`,
                formulaOriginal: formulaStr
            };
        }
    }

    static evaluarFormula(formulaStr, saldos) {
        const { resultado } = this.evaluarFormulaConTrazabilidad(formulaStr, saldos);
        return resultado;
    }

    static calcularPuntaje(valor, codigoFormula) {
        if (['519', '611', '530', '612'].includes(codigoFormula)) {
            if (valor >= 0.10) return 10;
            if (valor >= 0.05) return 7;
            if (valor >= 0)    return 4;
            return 0;
        }
        if (['505', '527', '606'].includes(codigoFormula)) {
            if (valor <= 0.03) return 10;
            if (valor <= 0.05) return 7;
            if (valor <= 0.08) return 4;
            return 0;
        }
        return valor > 0 ? 5 : 0;
    }
}

module.exports = CalculadoraService;
