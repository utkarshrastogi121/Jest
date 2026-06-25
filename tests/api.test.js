const { getUser } = require("../src/api");

test("fetch user", async () => {
  const user = await getUser();

  expect(user.name).toBe("Utkarsh");
});

// Mock Functions
// const fn = jest.fn();

// fn();
// fn();

// expect(fn).toHaveBeenCalledTimes(2);

// Mock Return Value
// const fn = jest.fn();

// fn.mockReturnValue("Hello");

// expect(fn()).toBe("Hello");

// Mock Resolved Value
// const fn = jest.fn();

// fn.mockResolvedValue("Success");

// test("async mock", async () => {
//   const result = await fn();

//   expect(result).toBe("Success");
// });