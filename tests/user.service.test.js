const axios = require("axios");
const { getUsers } = require("../src/user.service");

jest.mock("axios");

test("fetch users", async () => {
  axios.get.mockResolvedValue({
    data: [{ id: 1, name: "Utkarsh" }]
  });

  const users = await getUsers();

  expect(users.length).toBe(1);
  expect(users[0].name).toBe("Utkarsh");
});

// jest.mock("axios");
// replaces the real axios implementation with a mock.

// Why use mocks?
// Avoid DB calls
// Avoid external APIs
// Faster tests
// Isolated testing
