const { add, subtract } = require("../src/math");
const math= require("../src/math")

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
});

test("subtracts two numbers", () => {
  expect(subtract(10, 4)).toBe(6);
});

test("spy example", () => {
  const spy = jest.spyOn(math, "add");

  math.add(1, 2);

  expect(spy).toHaveBeenCalled();

  spy.mockRestore();
});

// Important Matchers:-

// toBe: Strict equality.
// expect(5).toBe(5);

// toEqual: Object comparison.
// expect({
//   name: "John"
// }).toEqual({
//   name: "John"
// });

// toContain
// expect(["a", "b"]).toContain("a");

// toBeTruthy
// expect(true).toBeTruthy();

// toBeFalsy
// expect(false).toBeFalsy();

// toThrow (imp)
// expect(() => {
//   throw new Error("failed");
// }).toThrow();


// beforeEach / afterEach
// let count;
// beforeEach(() => {
//   count = 0;
// });
// test("increment", () => {
//   count++;
//   expect(count).toBe(1);
// });
// test("fresh value", () => {
//   expect(count).toBe(0);
// });
// Runs before every test.

// Grouping Tests
// describe("Math Operations", () => {
//   test("add", () => {
//     expect(2 + 2).toBe(4);
//   });

//   test("subtract", () => {
//     expect(5 - 1).toBe(4);
//   });
// });

// Parameterized Tests
// test.each([
//   [1, 2, 3],
//   [2, 3, 5],
//   [10, 20, 30]
// ])("add %i + %i", (a, b, result) => {
//   expect(a + b).toBe(result);
// });