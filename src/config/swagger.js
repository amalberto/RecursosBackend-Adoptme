import swaggerJSDoc from 'swagger-jsdoc';

const swaggerOptions = {
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'Adoptme API',
            version: '1.0.0',
            description: 'API documentation for users, sessions, pets and adoptions endpoints.'
        },
        servers: [
            {
                url: 'http://localhost:8080',
                description: 'Local server'
            }
        ],
        components: {
            schemas: {
                ApiSuccess: {
                    type: 'object',
                    properties: {
                        status: { type: 'string', example: 'success' }
                    }
                },
                ApiError: {
                    type: 'object',
                    properties: {
                        status: { type: 'string', example: 'error' },
                        error: { type: 'string', example: 'User not found' }
                    }
                },
                User: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '67d5bb1f3d6a4379f0d00a11' },
                        first_name: { type: 'string', example: 'Ana' },
                        last_name: { type: 'string', example: 'Lopez' },
                        email: { type: 'string', example: 'ana@example.com' },
                        role: { type: 'string', example: 'user' },
                        pets: {
                            type: 'array',
                            items: { type: 'string' },
                            example: ['67d5bb1f3d6a4379f0d00b22']
                        }
                    }
                },
                Pet: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '67d5bb1f3d6a4379f0d00b22' },
                        name: { type: 'string', example: 'Firulais' },
                        specie: { type: 'string', example: 'dog' },
                        birthDate: { type: 'string', format: 'date-time' },
                        adopted: { type: 'boolean', example: false },
                        owner: { type: 'string', nullable: true, example: null },
                        image: { type: 'string', example: '/public/img/firulais.jpg' }
                    }
                },
                Adoption: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '67d5bb1f3d6a4379f0d00c33' },
                        owner: { type: 'string', example: '67d5bb1f3d6a4379f0d00a11' },
                        pet: { type: 'string', example: '67d5bb1f3d6a4379f0d00b22' }
                    }
                },
                RegisterRequest: {
                    type: 'object',
                    required: ['first_name', 'last_name', 'email', 'password'],
                    properties: {
                        first_name: { type: 'string', example: 'Ana' },
                        last_name: { type: 'string', example: 'Lopez' },
                        email: { type: 'string', example: 'ana@example.com' },
                        password: { type: 'string', example: '123456' }
                    }
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', example: 'ana@example.com' },
                        password: { type: 'string', example: '123456' }
                    }
                },
                CreatePetRequest: {
                    type: 'object',
                    required: ['name', 'specie', 'birthDate'],
                    properties: {
                        name: { type: 'string', example: 'Firulais' },
                        specie: { type: 'string', example: 'dog' },
                        birthDate: { type: 'string', format: 'date-time' }
                    }
                }
            }
        }
    },
    apis: ['./src/routes/users.router.js', './src/routes/sessions.router.js', './src/routes/pets.router.js', './src/routes/adoption.router.js', './src/routes/mocks.router.js']
};

const swaggerSpecs = swaggerJSDoc(swaggerOptions);

export default swaggerSpecs;