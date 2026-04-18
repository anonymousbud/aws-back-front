const express = require('express');
const router = express.Router();
const PostController = require('../controllers/message-controller');
const AuthController = require('../controllers/Auth');

/**
 * @swagger
 * tags:
 *   name: Posts
 *   description: Post creation and retrieval
 */

/**
 * @swagger
 * /posts/post:
 *   post:
 *     tags:
 *       - Posts
 *     summary: Create a new post
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostCreateRequest'
 *     responses:
 *       201:
 *         description: Post created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 postId:
 *                   type: integer
 *       400:
 *         description: Texte is required
 *       401:
 *         description: Not authorized
 *       500:
 *         description: Server error
 */
router.post('/post', AuthController.Auth, PostController.post);

/**
 * @swagger
 * /posts/messages:
 *   get:
 *     tags:
 *       - Posts
 *     summary: Get latest posts with pagination
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: List of posts
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PostsResponse'
 *       401:
 *         description: Not authorized
 *       500:
 *         description: Server error
 */
router.get('/messages',  PostController.messages);

module.exports = router;
