import { z } from "zod";

export const registerSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(3, "O nome deve possuir pelo menos 3 caracteres")
            .max(255, "O nome deve possuir no máximo 255 caracteres"),

        username: z
            .string()
            .trim()
            .min(3, "O nome de usuário deve possuir pelo menos 3 caracteres")
            .max(
                255,
                "O nome de usuário deve possuir no máximo 255 caracteres",
            ),

        password: z
            .string()
            .min(5, "A senha deve possuir pelo menos 5 caracteres"),

        confirmPassword: z.string().min(1, "Confirme sua senha"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "As senhas não coincidem",
        path: ["confirmPassword"],
    });

export type RegisterFormData = z.infer<typeof registerSchema>;
