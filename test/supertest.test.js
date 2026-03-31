import { describe, it, after, afterEach, before } from 'mocha';
import supertest from 'supertest';
import { expect } from 'chai';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { server } from '../src/app.js';
import userModel from '../src/dao/models/User.js';
import petModel from '../src/dao/models/Pet.js';
import adoptionModel from '../src/dao/models/Adoption.js';

const requester = supertest(server);
const mongoUrl = process.env.MONGO_URL;
const cleanupIds = {
    users: [],
    pets: [],
    adoptions: []
};

const createUserForTest = async () => {
    const doc = await userModel.create({
        first_name: 'Adopt',
        last_name: 'Tester',
        email: `adopt-${Date.now()}-${Math.floor(Math.random() * 100000)}@test.com`,
        password: '123456'
    });
    cleanupIds.users.push(doc._id);
    return doc;
};

const createPetForTest = async (overrides = {}) => {
    const doc = await petModel.create({
        name: `pet-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
        specie: 'dog',
        birthDate: new Date('2020-06-14T00:00:00.000Z'),
        ...overrides
    });
    cleanupIds.pets.push(doc._id);
    return doc;
};

describe('Pruebas de integracion', function () {
    this.timeout(15000);

    before(async function () {
        if (!mongoUrl) {
            this.skip();
            return;
        }
        if (mongoose.connection.readyState === 0) {
            try {
                await mongoose.connect(mongoUrl, { serverSelectionTimeoutMS: 3000 });
            } catch (error) {
                this.skip();
            }
        }
    });

    afterEach(async () => {
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.collection('pets').deleteMany({ name: { $in: ['testtest', 'pet-img-test'] } });
            if (cleanupIds.adoptions.length > 0) {
                await adoptionModel.deleteMany({ _id: { $in: cleanupIds.adoptions } });
            }
            if (cleanupIds.pets.length > 0) {
                await petModel.deleteMany({ _id: { $in: cleanupIds.pets } });
            }
            if (cleanupIds.users.length > 0) {
                await userModel.deleteMany({ _id: { $in: cleanupIds.users } });
            }
            cleanupIds.users = [];
            cleanupIds.pets = [];
            cleanupIds.adoptions = [];
        }
    });

    after(async () => {
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
        }
        if (server && server.listening) {
            await new Promise((resolve) => server.close(resolve));
        }
    });

    describe('GET /api/pets', () => {
        it('Debe responder status success y payload array', async () => {
            const { statusCode, body } = await requester.get('/api/pets');
            expect(statusCode).to.equal(200);
            expect(body).to.have.property('status').and.to.equal('success');
            expect(body).to.have.property('payload');
            expect(Array.isArray(body.payload)).to.equal(true);
        });
    });

    describe('POST /api/pets', () => {
        it('Debe crear una mascota en DB', async () => {
            const petMock = {
                name: 'testtest',
                specie: 'dog',
                birthDate: '2020-06-14'
            };

            const { statusCode, body } = await requester.post('/api/pets').send(petMock);
            expect(statusCode).to.equal(200);
            expect(body).to.have.property('status').and.to.equal('success');
            expect(body).to.have.property('payload');
            expect(body.payload).to.have.property('_id');
            expect(body.payload).to.have.property('name').and.to.equal(petMock.name);
        });
    });

    describe('POST /api/pets/withimage', () => {
        it('Debe crear mascota con imagen y setear cookie cookieServer', async () => {
            const fixturePath = path.join(process.cwd(), 'test', 'fixtures', 'img-roger.jpg');
            fs.mkdirSync(path.dirname(fixturePath), { recursive: true });
            fs.writeFileSync(fixturePath, 'fake-image-content');

            const petMock = {
                name: 'pet-img-test',
                specie: 'rabbit',
                birthDate: '2020-06-14'
            };

            const { statusCode, body, headers } = await requester
                .post('/api/pets/withimage')
                .field('name', petMock.name)
                .field('specie', petMock.specie)
                .field('birthDate', petMock.birthDate)
                .attach('image', fixturePath);

            const cookieName = headers['set-cookie']?.[0]?.split('=')?.[0];
            expect(statusCode).to.equal(200);
            expect(body).to.have.property('status').and.to.equal('success');
            expect(body).to.have.property('payload');
            expect(body.payload).to.have.property('image');
            expect(cookieName).to.equal('cookieServer');
            expect(fs.existsSync(body.payload.image)).to.equal(true);

            fs.unlinkSync(body.payload.image);
            fs.unlinkSync(fixturePath);
        });
    });

    describe('GET /api/adoptions', () => {
        it('Debe responder status success y payload array', async () => {
            const { statusCode, body } = await requester.get('/api/adoptions');
            expect(statusCode).to.equal(200);
            expect(body).to.have.property('status').and.to.equal('success');
            expect(Array.isArray(body.payload)).to.equal(true);
        });
    });

    describe('GET /api/adoptions/:aid', () => {
        it('Debe devolver 404 cuando la adopcion no existe', async () => {
            const fakeId = new mongoose.Types.ObjectId().toString();
            const { statusCode, body } = await requester.get(`/api/adoptions/${fakeId}`);
            expect(statusCode).to.equal(404);
            expect(body).to.have.property('status').and.to.equal('error');
            expect(body).to.have.property('error').and.to.equal('Adoption not found');
        });
    });

    describe('POST /api/adoptions/:uid/:pid', () => {
        it('Debe crear una adopcion cuando user y pet existen', async () => {
            const user = await createUserForTest();
            const pet = await createPetForTest();

            const { statusCode, body } = await requester.post(`/api/adoptions/${user._id}/${pet._id}`);
            expect(statusCode).to.equal(200);
            expect(body).to.have.property('status').and.to.equal('success');
            expect(body).to.have.property('message').and.to.equal('Pet adopted');

            const adoptionDoc = await adoptionModel.findOne({ owner: user._id, pet: pet._id });
            expect(!!adoptionDoc).to.equal(true);
            cleanupIds.adoptions.push(adoptionDoc._id);
        });

        it('Debe devolver 404 cuando el user no existe', async () => {
            const fakeUserId = new mongoose.Types.ObjectId().toString();
            const pet = await createPetForTest();

            const { statusCode, body } = await requester.post(`/api/adoptions/${fakeUserId}/${pet._id}`);
            expect(statusCode).to.equal(404);
            expect(body).to.have.property('status').and.to.equal('error');
            expect(body).to.have.property('error').and.to.equal('user Not found');
        });

        it('Debe devolver 404 cuando el pet no existe', async () => {
            const user = await createUserForTest();
            const fakePetId = new mongoose.Types.ObjectId().toString();

            const { statusCode, body } = await requester.post(`/api/adoptions/${user._id}/${fakePetId}`);
            expect(statusCode).to.equal(404);
            expect(body).to.have.property('status').and.to.equal('error');
            expect(body).to.have.property('error').and.to.equal('Pet not found');
        });

        it('Debe devolver 400 cuando el pet ya fue adoptado', async () => {
            const user = await createUserForTest();
            const pet = await createPetForTest({ adopted: true, owner: user._id });

            const { statusCode, body } = await requester.post(`/api/adoptions/${user._id}/${pet._id}`);
            expect(statusCode).to.equal(400);
            expect(body).to.have.property('status').and.to.equal('error');
            expect(body).to.have.property('error').and.to.equal('Pet is already adopted');
        });
    });
});
