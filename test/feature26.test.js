
const assert = require("node:assert/strict");
const calculadora = require("../src/features/feature26");

// Caso 1: Datas com diferença de 26 anos
assert.equal(
  calculadora.execute({
    nascimento: "2000-11-26",
    referencia: "2026-11-26"
  }),
  9496
);

// Caso 2: Datas com diferença de 1 dia
assert.equal(
  calculadora.execute({
    nascimento: "2026-11-26",
    referencia: "2026-11-27"
  }),
  1
);

// Caso 3: Data inválida
assert.throws(
  () => calculadora.execute({
    nascimento: "2026-02-30",
    referencia: "2026-11-27"
  }),
  /data inválida/
);

console.log("Todos os testes passaram!");
