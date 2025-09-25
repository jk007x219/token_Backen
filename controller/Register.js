import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../libs/prisma.js";

export const register = async (req, res) => {
  const { username, password, name, role } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { username, password: hashed, name, role },
      select: { id: true, username: true, name: true, role: true, createdAt: true },
    });
    res.status(201).json({ message: "User registered", user });
    } catch (err) {
        res.status(400).send(err.message);
    }
};