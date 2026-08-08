// const express = require("express");
import express from "express";
const router = express.Router();
import { createUser, getUsers, updateUser, deleteUser } from "../controllers/user.controller.js";

/**
 * @swagger
 * /api/user:
 *   post:
 *     summary: Create a new user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - phoneNumber
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Password123
 *               phoneNumber:
 *                 type: string
 *                 example: "+919876543210"
 *               address:
 *                 type: string
 *                 example: Delhi
 *               requirements:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - Passport
 *                   - Address Proof
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */
router.post("/", createUser);
/**
 * @swagger
 * /api/user:
 *   get:
 *     summary: Get all users
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       404:
 *         description: No users found
 *       500:
 *         description: Internal server error
 */
router.get("/", getUsers);
/**
 * @swagger
 * /api/user/{id}:
 *   put:
 *     summary: Update a user
 *     description: Update an existing user's details by user ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: 66b1a2c3d4e5f67890123456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Password123
 *               phoneNumber:
 *                 type: string
 *                 example: "+919876543210"
 *               address:
 *                 type: string
 *                 example: Delhi
 *               requirements:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - Passport
 *                   - Address Proof
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Invalid user ID or request data
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", updateUser);
/**
 * @swagger
 * /api/user/{id}:
 *   delete:
 *     summary: Delete a user
 *     description: Delete an existing user by user ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: 66b1a2c3d4e5f67890123456
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", deleteUser);

export default router