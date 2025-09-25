import jwt from "jsonwebtoken";

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.sendStatus(401); // Unauthorized
    }

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            return res.status(403).send("Access token expired"); // Forbidden
        }

        req.user = user; // เพิ่มข้อมูล user ให้ request
        next(); // ไป middleware ถัดไป
    });
}

export default authenticateToken;
