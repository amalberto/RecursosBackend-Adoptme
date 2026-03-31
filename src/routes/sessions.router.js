import { Router } from 'express';
import sessionsController from '../controllers/sessions.controller.js';

const router = Router();

/**
 * @openapi
 * /api/sessions/register:
 *   post:
 *     summary: Register a user
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       200:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: string
 *                       example: 67d5bb1f3d6a4379f0d00a11
 *       400:
 *         description: Invalid input or user already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.post('/register',sessionsController.register);

/**
 * @openapi
 * /api/sessions/login:
 *   post:
 *     summary: Login and set session cookie
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Logged in
 *       400:
 *         description: Missing values or invalid password
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.post('/login',sessionsController.login);

/**
 * @openapi
 * /api/sessions/current:
 *   get:
 *     summary: Get current authenticated user from protected cookie
 *     tags: [Sessions]
 *     responses:
 *       200:
 *         description: Current user retrieved
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: object
 */
router.get('/current',sessionsController.current);

/**
 * @openapi
 * /api/sessions/unprotectedLogin:
 *   get:
 *     summary: Unprotected login endpoint (same credentials flow)
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Unprotected Logged in
 *       400:
 *         description: Missing values or invalid password
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.get('/unprotectedLogin',sessionsController.unprotectedLogin);

/**
 * @openapi
 * /api/sessions/unprotectedCurrent:
 *   get:
 *     summary: Get current user from unprotected cookie
 *     tags: [Sessions]
 *     responses:
 *       200:
 *         description: Current user retrieved
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     payload:
 *                       type: object
 */
router.get('/unprotectedCurrent',sessionsController.unprotectedCurrent);

export default router;