const calculator = require("../src/calculator");

describe("Fonctions de calcul", () => {
  test("add additionne deux nombres", () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test("subtract soustrait deux nombres", () => {
    expect(calculator.subtract(10, 4)).toBe(6);
  });

  test("multiply multiplie deux nombres", () => {
    expect(calculator.multiply(3, 7)).toBe(21);
  });

  test("divide divise deux nombres", () => {
    expect(calculator.divide(20, 5)).toBe(4);
  });

  test("divide lance une erreur si division par zero", () => {
    expect(() => calculator.divide(10, 0)).toThrow("Division par zero interdite");
  });
});
