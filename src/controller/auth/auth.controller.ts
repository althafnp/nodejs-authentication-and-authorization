import { Request, Response } from "express";
import { registerSchema } from "./auth.schema";
import { User } from "../../models/user.model";
import { hashPassword } from "../../lib/hash";


export const registerHandler = async (req: Request, res: Response) => {
    try {
        const result = registerSchema.safeParse(req.body);

        if(!result.success) {
            return res.status(400).json({
                message: 'Invalid data', errors: result.error.flatten()
            })
        };

        const { name, email, password } = result.data;

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email: normalizedEmail });

        if(existingUser) {
            res.status(409).json({ message: "User already exists" })
        };

        const passwordHash = await hashPassword(password);

        const newUser = await User.create({
            name,
            email: normalizedEmail,
            passwordHash,
            role: 'user',
            isEmailVerified: false,
            twoFactorEnabled: false
        })

    } catch (error) {
        
    }
}