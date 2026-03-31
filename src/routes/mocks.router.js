import { Router } from 'express';
import { generatePets, generatePetsForInsert } from '../mocks/pets.mock.js';
import { generateUsers, generateUsersForInsert } from '../mocks/users.mock.js';
import { usersService, petsService } from '../services/index.js';

const router = Router();

/**
 * @openapi
 * /api/mocks/mockingpets:
 *   get:
 *     summary: Generate 50 mock pets (not persisted)
 *     tags: [Mocks]
 *     responses:
 *       200:
 *         description: Mock pets generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Pet'
 */
router.get('/mockingpets', (req, res) => {
    const pets = generatePets();
    res.send({ status: 'success', payload: pets });
});

/**
 * @openapi
 * /api/mocks/mockingusers:
 *   get:
 *     summary: Generate mock users (default 50, configurable with query count)
 *     tags: [Mocks]
 *     parameters:
 *       - in: query
 *         name: count
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 0
 *           example: 50
 *     responses:
 *       200:
 *         description: Mock users generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/User'
 */
router.get('/mockingusers', async (req, res) => {
    const parsed = Number(req.query.count);
    const count = Number.isFinite(parsed) && parsed >= 0 ? parsed : 50;
    const users = await generateUsers(count);
    res.send({ status: 'success', payload: users });
});

/**
 * @openapi
 * /api/mocks/generateData:
 *   post:
 *     summary: Generate and persist users and pets into MongoDB
 *     tags: [Mocks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               users:
 *                 type: integer
 *                 minimum: 0
 *                 example: 5
 *               pets:
 *                 type: integer
 *                 minimum: 0
 *                 example: 10
 *     responses:
 *       200:
 *         description: Data generated and inserted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: object
 *                       properties:
 *                         insertedUsers:
 *                           type: integer
 *                           example: 5
 *                         insertedPets:
 *                           type: integer
 *                           example: 10
 *       400:
 *         description: Invalid input values
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       500:
 *         description: Unexpected server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.post('/generateData', async (req, res) => {
    const { users = 0, pets = 0 } = req.body;
    if (typeof users !== 'number' || typeof pets !== 'number' || users < 0 || pets < 0) {
        return res.status(400).send({ status: 'error', error: 'users y pets deben ser números >= 0' });
    }
    try {
        let insertedUsers = 0;
        let insertedPets = 0;
        if (users > 0) {
            const usersDocs = await generateUsersForInsert(users);
            const result = await usersService.createMany(usersDocs);
            insertedUsers = result.length;
        }
        if (pets > 0) {
            const petsDocs = generatePetsForInsert(pets);
            const result = await petsService.createMany(petsDocs);
            insertedPets = result.length;
        }
        res.send({ status: 'success', payload: { insertedUsers, insertedPets } });
    } catch (error) {
        res.status(500).send({ status: 'error', error: error.message });
    }
});

export default router;
