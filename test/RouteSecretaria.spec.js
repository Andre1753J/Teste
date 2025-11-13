const { test, expect, describe} = require('@jest/globals');
const request = require("supertest");
require('dotenv').config();

describe("Teste de integração rotas da API Frotas - Secretaria", () => {
    const BASE_URL = process.env.API_BASE_URL;
    const API_USER_ADMIN = process.env.API_USER_ADMIN;
    const API_PASS = process.env.API_PASS;

    const req = request(BASE_URL);
    let token;
    test("Deve autenticar na API - usando o ADMIN", async () => {
        const dados = await req
        .post('/login')
        .send({
            credencial: API_USER_ADMIN,
            senha: API_PASS
        })
        .set('Accept', 'application/json');
        // console.log(dados.body);
        expect(dados.status).toBe(200);
        token = dados.body?.data?.token;
        // console.log(token);
    })
    test("Deve retornar uma lista de secretarias", async () => {
        const dados = await req
        .get('/secretarias')
        .set('Authorization', `Bearer ${token}`)
        .set('Accept', 'application/json');
        console.log(dados.body);
        expect(dados.status).toBe(200);
    })
})