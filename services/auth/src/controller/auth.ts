import User from "../model/User.js";
import jwt from "jsonwebtoken";
import TryCatch from "../middleware/trycatch.js";
import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../middleware/isAuth.js";

export const loginUser = TryCatch(async (req: Request, res: Response) => {
    const { email, name, picture } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({
            email,
            name,
            image: picture,
        });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
        expiresIn: "15d",
    });
    res.status(200).json({
        success: true,
        user,
        token,
        message: "logged in successfully",
    });
});

const allowedRoles = ["customer", "rider", "seller"] as const;
type Role = (typeof allowedRoles)[number];

export const addUserRole = TryCatch(async (req: AuthenticatedRequest, res: Response) => {
    if (!req.user?._id && !req.user?.id) {
        return res.status(401).json({
            message: "Unauthorized",
        });
    }
    const { role } = req.body as { role: Role };
    if (!role || !allowedRoles.includes(role)) {
        return res.status(400).json({
            message: "Invalid role",
        });
    }
    const userId = req.user._id ?? req.user.id;
    const user = await User.findByIdAndUpdate(userId, { role }, { new: true });
    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
        expiresIn: "1d",
    });
    res.json({ user, token });
});