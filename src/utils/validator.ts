import { z } from "zod";

export const emailValidator = z.string().email("Invalid email address");
export const urlValidator = z.string().url("Invalid URL");
export const phoneValidator = z.string().min(10, "Phone must be at least 10 digits");
