import { Router } from 'express';
import { generatePets, generatePetsForInsert } from '../mocks/pets.mock.js';
import { generateUsers, generateUsersForInsert } from '../mocks/users.mock.js';
import { usersService, petsService } from '../services/index.js';

const router = Router();

router.get('/mockingpets', (req, res) => {
    const pets = generatePets();
    res.send({ status: 'success', payload: pets });
});

router.get('/mockingusers', async (req, res) => {
    const parsed = Number(req.query.count);
    const count = Number.isFinite(parsed) && parsed >= 0 ? parsed : 50;
    const users = await generateUsers(count);
    res.send({ status: 'success', payload: users });
});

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
