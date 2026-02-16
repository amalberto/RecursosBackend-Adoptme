import { Router } from 'express';
import { generatePets } from '../mocks/pets.mock.js';
import { generateUsers } from '../mocks/users.mock.js';

const router = Router();

router.get('/mockingpets', (req, res) => {
    const pets = generatePets();
    res.send({ status: 'success', payload: pets });
});

router.get('/mockingusers', async (req, res) => {
    const count = parseInt(req.query.count) || 50;
    const users = await generateUsers(count);
    res.send({ status: 'success', payload: users });
});

export default router;
