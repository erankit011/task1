const fc = require('fast-check');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const User = require('../../models/user.model');
const bcrypt = require('bcrypt');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
});

// Feature: fullstack-auth-email-verification, Property 3: Password Hashing on Storage
describe('Property 3: Password Hashing on Storage', () => {
  test('for any password string (min 6 chars), the stored password is a bcrypt hash that verifies correctly', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 6, maxLength: 100 }),
        async (password) => {
          const user = await User.create({
            name: 'Test User',
            email: `test-${Math.random()}@example.com`,
            password: password
          });

          // Password should not equal original (it's hashed)
          expect(user.password).not.toBe(password);

          // Password should be a bcrypt hash (starts with $2a$, $2b$, or $2y$)
          expect(user.password).toMatch(/^\$2[aby]\$/);

          // Password should verify correctly with bcrypt
          const isValid = await bcrypt.compare(password, user.password);
          expect(isValid).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: fullstack-auth-email-verification, Property 4: New User Verification Status
describe('Property 4: New User Verification Status', () => {
  test('for any new user creation, isVerified defaults to false', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          name: fc.string({ minLength: 2, maxLength: 50 }),
          email: fc.emailAddress(),
          password: fc.string({ minLength: 6, maxLength: 100 })
        }),
        async (userData) => {
          const user = await User.create({
            ...userData,
            email: `${Math.random()}-${userData.email}` // Ensure unique email
          });

          // isVerified should be false by default
          expect(user.isVerified).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: fullstack-auth-email-verification, Property 27: User Schema Completeness
describe('Property 27: User Schema Completeness', () => {
  test('for any created user, all required fields exist with correct types', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          name: fc.string({ minLength: 2, maxLength: 50 }),
          email: fc.emailAddress(),
          password: fc.string({ minLength: 6, maxLength: 100 })
        }),
        async (userData) => {
          const user = await User.create({
            ...userData,
            email: `${Math.random()}-${userData.email}` // Ensure unique email
          });

          // All required fields should exist
          expect(user).toHaveProperty('name');
          expect(user).toHaveProperty('email');
          expect(user).toHaveProperty('password');
          expect(user).toHaveProperty('isVerified');
          expect(user).toHaveProperty('createdAt');

          // Check correct types
          expect(typeof user.name).toBe('string');
          expect(typeof user.email).toBe('string');
          expect(typeof user.password).toBe('string');
          expect(typeof user.isVerified).toBe('boolean');
          expect(user.createdAt).toBeInstanceOf(Date);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: fullstack-auth-email-verification, Property 28: Automatic Timestamp Generation
describe('Property 28: Automatic Timestamp Generation', () => {
  test('for any new user, createdAt is automatically set to current time', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          name: fc.string({ minLength: 2, maxLength: 50 }),
          email: fc.emailAddress(),
          password: fc.string({ minLength: 6, maxLength: 100 })
        }),
        async (userData) => {
          const beforeCreation = Date.now();
          const user = await User.create({
            ...userData,
            email: `${Math.random()}-${userData.email}` // Ensure unique email
          });
          const afterCreation = Date.now();

          // createdAt should be set
          expect(user.createdAt).toBeDefined();

          // createdAt should be a Date
          expect(user.createdAt).toBeInstanceOf(Date);

          // createdAt should be within the creation time window (with 1 second tolerance)
          const createdAtTime = user.createdAt.getTime();
          expect(createdAtTime).toBeGreaterThanOrEqual(beforeCreation - 1000);
          expect(createdAtTime).toBeLessThanOrEqual(afterCreation + 1000);
        }
      ),
      { numRuns: 100 }
    );
  });
});
