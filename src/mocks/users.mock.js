import { faker } from '@faker-js/faker';
import { createHash } from '../utils/index.js';

export const generateUsers = async (count = 50) => {
    const hashedPassword = await createHash('coder123');
    const users = [];
    for (let i = 0; i < count; i++) {
        users.push({
            _id: faker.database.mongodbObjectId(),
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: `user_${i}_${Date.now()}@mock.fake`,
            password: hashedPassword,
            role: Math.random() > 0.5 ? 'admin' : 'user',
            pets: [],
        });
    }
    return users;
};

export const generateUsersForInsert = async (count = 50) => {
    const hashedPassword = await createHash('coder123');
    const users = [];
    for (let i = 0; i < count; i++) {
        users.push({
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: `user_${i}_${Date.now()}@coder.fake`,
            password: hashedPassword,
            role: Math.random() > 0.5 ? 'admin' : 'user',
            pets: [],
        });
    }
    return users;
};
