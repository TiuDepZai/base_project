const chai = require('chai');
const sinon = require('sinon');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sinonChai = require('sinon-chai').default || require('sinon-chai');


chai.use(sinonChai);
const expect = chai.expect;

const User = require('../models/User');
const { registerUser, loginUser } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

describe('Authentication', () => {


  afterEach(() => {
    sinon.restore();
  });

  describe('User Registration', () => {
      it('Should register a new user successfully', async () => {

        // Mock request data
        const req = {
            body: {
                name: "Test User",
                email: "test@example.com",
                password: "password123",
                role: "employee"
            }
        };

        sinon.stub(User, 'findOne').resolves(null);

        // Mock created user including token
        const createdUser = {
            id: '1',
            name: req.body.name,
            email: req.body.email,
            role: req.body.role
        };

        // Mock token
        const mockToken = 'mock-jwt-token';
        
        // Setup stubs
        const hashStub = sinon.stub(bcrypt, 'hash').resolves('hashedPassword');
        const createStub = sinon.stub(User, 'create').resolves(createdUser);
        const tokenStub = sinon.stub(jwt, 'sign').returns(mockToken);

        // Mock response object
        const res = {
            status: sinon.stub().returnsThis(),
            json: sinon.spy()
        };

        // Call function
        await registerUser(req, res);

        // Assertions
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({
          id: createdUser.id,
          name: createdUser.name,
          email: createdUser.email,
          role: createdUser.role,
          token: 'mock-jwt-token'
        })).to.be.true;

      });

      it('Should return 400 if email is already in use', async () => {
        const req = {
          body: {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123',
            role: 'employee'
          }
        };

        const res = {
          status: sinon.stub().returnsThis(),
          json: sinon.spy()
        };

        // Simulate existing user
        sinon.stub(User, 'findOne').resolves({ id: 'existing-id', email: req.body.email });

        await registerUser(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
          message: sinon.match.string // could check exact message if needed
        })).to.be.true;

        sinon.restore();
      });

      it('Should return 400 if password is less than 8 characters', async () => {
        const req = {
          body: {
            name: 'Test User',
            email: 'test@example.com',
            password: 'short',
            role: 'employee'
          }
        };

        const res = {
          status: sinon.stub().returnsThis(),
          json: sinon.spy()
        };

        await registerUser(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
          message: sinon.match.string
        })).to.be.true;
      });

      it('Should return 400 if required registration fields are missing (name)', async () => {
        const req = {
          body: {
            email: 'test@example.com',
            password: 'password123',
            // name is missing
            role: 'employee'
          }
        };

        const res = {
          status: sinon.stub().returnsThis(),
          json: sinon.spy()
        };

        await registerUser(req, res);

        sinon.assert.calledWith(res.status, 400);
        sinon.assert.calledOnce(res.json);

        const errorResponse = res.json.firstCall.args[0];
        expect(errorResponse).to.have.property('message').that.matches(/name/i);
      });

      it('Should default to employee role if an invalid role is provided', async () => {
        const req = {
          body: {
            name: 'Invalid Role User',
            email: 'invalidrole@example.com',
            password: 'Password1',
            role: 'super-admin' // invalid
          }
        };

        const res = {
          status: sinon.stub().returnsThis(),
          json: sinon.spy()
        };

        sinon.stub(User, 'findOne').resolves(null);
        sinon.stub(User, 'create').resolves({
          id: '12345',
          name: req.body.name,
          email: req.body.email,
          role: 'employee' // expected default
        });
        sinon.stub(jwt, 'sign').returns('mock-jwt-token');

        await registerUser(req, res);

        expect(res.status.calledWith(201)).to.be.true;
        const response = res.json.firstCall.args[0];
        expect(response).to.have.property('role', 'employee');

        sinon.restore();
      });
      // it('Hash the password before saving a new user', async () => {
      //   const req = {
      //     body: {
      //       name: 'Test User',
      //       email: 'test@example.com',
      //       password: 'password123',
      //       role: 'employee'
      //     }
      //   };

      //   const res = {
      //     status: sinon.stub().returnsThis(),
      //     json: sinon.spy()
      //   };

      //   sinon.restore();

      //   // Spy on bcrypt.hash to ensure it is called with the correct password
      //   const hashSpy = sinon.spy(bcrypt, 'hash');

      //   // Stub User.findOne to return null (email not taken)
      //   sinon.stub(User, 'findOne').resolves(null);

      //   // Stub User.create to simulate user creation
      //   sinon.stub(User, 'create').callsFake(async (userData) => {
      //     return { id: '1', ...userData };
      //   });

      //   await registerUser(req, res);

      //   // Check that bcrypt.hash was called once with the original password
      //   sinon.assert.calledOnce(hashSpy);
      //   sinon.assert.calledWith(hashSpy, 'password123');

      //   // Also check success response
      //   sinon.assert.calledWith(res.status, 201);
      //   sinon.assert.calledOnce(res.json);

      //   sinon.restore();
      // });
  });

  describe('User Login (Manager & Employee', () => {
   
    it('Should return JWT for valid employee credentials', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);

      const req = {
        body: {
          email: 'test@example.com',
          password: 'password123'
        }
      };

      const res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };

      const mockUser = {
        _id: '1123',
        id: '1123',
        email: 'test@example.com',
        password: hashedPassword,
        name: 'Test User',
        role: 'employee',
        toJSON() {
          return {
            id: this._id,
            email: this.email,
            name: this.name,
            role: this.role
          };
        }
      };

      sinon.restore();

      sinon.stub(User, 'findOne').resolves(mockUser);
      sinon.stub(bcrypt, 'compare').resolves(true);
      sinon.stub(jwt, 'sign').returns('mock-jwt-token');

      await loginUser(req, res);


      expect(res.json).to.have.been.calledWithMatch({
        id: mockUser.id,
        name: mockUser.name,
        email: mockUser.email,
        role: mockUser.role,
        token: 'mock-jwt-token'
      });

      sinon.restore();
    });

    it('Should return JWT for valid manager credentials', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);

      const req = {
        body: {
          email: 'manager@example.com',
          password: 'password123'
        }
      };

      const res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };

      const mockManager = {
        _id: '2244',
        id: '2244',
        email: 'manager@example.com',
        password: hashedPassword,
        name: 'Manager User',
        role: 'manager',
        toJSON() {
          return {
            id: this._id,
            email: this.email,
            name: this.name,
            role: this.role
          };
        }
      };

      sinon.restore();

      sinon.stub(User, 'findOne').resolves(mockManager);
      sinon.stub(bcrypt, 'compare').resolves(true);
      sinon.stub(jwt, 'sign').returns('mock-jwt-token');

      await loginUser(req, res);

      expect(res.json).to.have.been.calledWithMatch({
        id: mockManager.id,
        name: mockManager.name,
        email: mockManager.email,
        role: mockManager.role,
        token: 'mock-jwt-token'
      });

      sinon.restore();
    });
    
    it('Should return 401 if password is wrong', async () => {
      const req = {
        body: {
          email: 'test@example.com',
          password: 'wrongpass'
        }
      };

      const res = {
        status: sinon.stub().returnsThis(),
        json: sinon.spy()
      };

      // Mock user found with some hashed password
      const mockUser = {
        password: 'hashedPassword' // dummy hashed password string
      };

      sinon.restore();

      sinon.stub(User, 'findOne').resolves(mockUser);
      sinon.stub(bcrypt, 'compare').resolves(false); // password comparison fails

      await loginUser(req, res);

      expect(res.status.calledWith(401)).to.be.true;
      expect(res.json.calledOnce).to.be.true;
      expect(res.json.firstCall.args[0]).to.have.property('message', 'Invalid email or password');

      sinon.restore();
    });

    it('Should return 401 if email is wrong', async () => {
      const req = {
        body: {
          email: 'wrongemail@example.com',
          password: 'somepassword'
        }
      };

      const res = {
        status: sinon.stub().returnsThis(),
        json: sinon.spy()
      };

      sinon.restore();

      sinon.stub(User, 'findOne').resolves(null);  // user not found
      // No need to stub bcrypt.compare because it won't be called

      await loginUser(req, res);

      expect(res.status.calledWith(401)).to.be.true;
      expect(res.json.calledOnce).to.be.true;
      expect(res.json.firstCall.args[0]).to.have.property('message', 'Invalid email or password');

      sinon.restore();
    });

    it('Should return 400 if password is missing in login request', async () => {
      const req = {
        body: {
          email: 'test@example.com'
        }
      };

      const res = {
        status: sinon.stub().returnsThis(),
        json: sinon.spy()
      };

      await loginUser(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.firstCall.args[0])
        .to.have.property('message')
        .that.includes('Password is required');

      sinon.restore();
    });

    
  });

   
  
});

