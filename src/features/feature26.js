// Funcionalidade 26: Calculadora de idade.
// Objetivo: Calcula idade completa na data atual ou de referência.
// Exemplo de entrada: { nascimento: '2000-11-26', referencia: '2026-11-26' }
// Implemente conforme as regras e critérios do enunciado fornecido pelo professor.

const implemented = true;

// Desenvolva a regra de negócio e valide todos os dados de entrada.
function execute(input) {
  if (!input || typeof input !== "object") {
    throw new Error("Entrada inválida.");
  }

  const { nascimento, referencia } = input;

  function validarData(data, campo) {
    if (typeof data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      throw new Error(`O campo ${campo} deve estar no formato YYYY-MM-DD.`);
    }

    const [ano, mes, dia] = data.split("-").map(Number);
    const dataObj = new Date(Date.UTC(ano, mes - 1, dia));

    if (
      dataObj.getUTCFullYear() !== ano ||
      dataObj.getUTCMonth() !== mes - 1 ||
      dataObj.getUTCDate() !== dia
    ) {
      throw new Error(`O campo ${campo} contém uma data inválida.`);
    }

    return dataObj;
  }

  const d1 = validarData(nascimento, "nascimento");
  const d2 = validarData(referencia, "referencia");

  const diferenca = d2.getTime() - d1.getTime();

  return Math.floor(diferenca / (1000 * 60 * 60 * 24));
}

// Mantém o contrato de integração utilizado pela API central.
module.exports = {
  id: 26,
  name: "Calculadora de dias até uma data",
  description: "Calcula dias entre referência e data-alvo.",
  implemented,
  execute
};


