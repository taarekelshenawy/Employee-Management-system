import { z } from "zod";


const UserSchema = z.object({
    email: z
      .string()
      .email("Invalid email")
      .min(3)
      .max(50),
  
    password: z
      .string()
      .min(6, "Password must be at least 8 characters")
      .max(20, "Password must not exceed 20 characters")
    });

export default UserSchema;

