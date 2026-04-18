const express = require('express')
const path = require('path');
const app = express();
const db = require('./db');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const UserRouter = require('./routes/User');
const PostRouter = require("./routes/message-route");

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'X-like API',
      version: '1.0.0',
      description: 'API documentation for the X-like social media backend',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local server' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        UserAuthRequest: {
          type: 'object',
          required: ['username', 'password'],
          properties: {
            username: { type: 'string', example: 'sami' },
            password: { type: 'string', example: 'Password123' }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: { type: 'string' },
            userId: { type: 'integer' }
          }
        },
        PostCreateRequest: {
          type: 'object',
          required: ['texte'],
          properties: {
            texte: { type: 'string', example: 'Hello world from X-like!' }
          }
        },
        Post: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            date: { type: 'string', format: 'date-time' },
            texte: { type: 'string' },
            author_id: { type: 'integer' },
            author: { type: 'string' }
          }
        },
        PostsResponse: {
          type: 'object',
          properties: {
            posts: {
              type: 'array',
              items: { $ref: '#/components/schemas/Post' }
            },
            page: { type: 'integer' },
            limit: { type: 'integer' }
          }
        }
      }
    }
  },
  apis: [path.join(__dirname, './routes/*.js')]
};

const cors = require("cors");
const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(
  cors({
    origin: "https://aws-x-alternative.vercel.app",
  }),
);

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));
app.use('/users', UserRouter);
app.use('/posts', PostRouter);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000 ");
});
