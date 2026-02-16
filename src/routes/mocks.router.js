import { Router } from 'express';
import { generatePets } from '../mocks/pets.mock.js';

const router = Router();

router.get('/mockingpets', (req, res) => {
    const pets = generatePets();
    res.send({ status: 'success', payload: pets });
});

export default router;
