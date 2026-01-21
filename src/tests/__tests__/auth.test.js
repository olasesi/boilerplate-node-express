// __tests__/auth.test.ts
const request = require('supertest');
const { app } = require('../../../index');

// Use a describe block to group related tests and manage setup/teardown for this group
describe('Auth API Endpoints', () => {
  beforeEach(async () => {
    //await dbInstance.sync({ force: true }); // Uncomment if you want to reset DB before each test
  });

  test('GET /api/v1/auth/register should create a new user', async () => {
    const response = await request(app).get('/api/v1/auth/register');
  
    // Check the HTTP status code
    expect(response.status).toBe(200);
  
    // Check the JSON data inside the body
    expect(response.body.success).toBe(true); // Added .body here
    expect(response.body.message).toBe('Registration successful'); // Added .body here
  });
  
  test('GET /api/v1/auth/login should return a token for a registered user', async () => {
    const response = await request(app).get('/api/v1/auth/login');
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true); // Added .body here
    expect(response.body.message).toBe('Login was successful'); // Added .body here
  });

});