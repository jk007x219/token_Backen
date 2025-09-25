import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../libs/prisma.js";

export const login = async (req, res) => {
  const { username, password } = req.body ?? {};
  if (!username || !password) {
    return res.status(400).json({ message: "Username & password are required" });
  }
    try {
        const user = await prisma.user.findUnique({
            where: { username },
            select: { id: true, username: true, password: true },
        });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const accessToken = jwt.sign(
            { userId: user.id, username: user.username },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" }
        );
        const refreshToken = jwt.sign(
            { userId: user.id, username: user.username },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: "7d" }
        );

        return res.json({ accessToken, refreshToken });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
