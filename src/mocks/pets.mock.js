import { faker } from '@faker-js/faker';

const SPECIES = ['perro', 'gato', 'conejo', 'hamster', 'pajaro', 'tortuga'];

export const generatePets = (count = 50) => {
    const pets = [];
    for (let i = 0; i < count; i++) {
        pets.push({
            _id: faker.database.mongodbObjectId(),
            name: faker.animal.petName(),
            specie: SPECIES[Math.floor(Math.random() * SPECIES.length)],
            birthDate: faker.date.past({ years: 10 }),
            adopted: false,
            owner: null,
            image: faker.image.url(),
        });
    }
    return pets;
};

export const generatePetsForInsert = (count = 50) => {
    const pets = [];
    for (let i = 0; i < count; i++) {
        pets.push({
            name: faker.animal.petName(),
            specie: SPECIES[Math.floor(Math.random() * SPECIES.length)],
            birthDate: faker.date.past({ years: 10 }),
            adopted: false,
            owner: null,
            image: faker.image.url(),
        });
    }
    return pets;
};
