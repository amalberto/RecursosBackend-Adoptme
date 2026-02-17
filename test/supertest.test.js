import supertest from 'supertest';
import { expect } from 'chai';

const requester = supertest('http://localhost:8080');

describe('Test de endpoints de Mocks', () => {
    describe('GET /api/mocks/mockingpets', () => {
        it('Debe devolver un array de 50 pets mock', async () => {
            const { statusCode, body } = await requester.get('/api/mocks/mockingpets');
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.be.an('array');
            expect(body.payload.length).to.equal(50);
        });
    });

    describe('GET /api/mocks/mockingusers', () => {
        it('Debe devolver un array de 50 users mock por defecto', async () => {
            const { statusCode, body } = await requester.get('/api/mocks/mockingusers');
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.be.an('array');
            expect(body.payload.length).to.equal(50);
        });
    });

    describe('POST /api/mocks/generateData', () => {
        it('Debe insertar users y pets en la base de datos', async () => {
            const { statusCode, body } = await requester
                .post('/api/mocks/generateData')
                .send({ users: 2, pets: 3 });
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload.insertedUsers).to.equal(2);
            expect(body.payload.insertedPets).to.equal(3);
        });
    });
});
