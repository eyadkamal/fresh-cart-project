import z from "zod"

export const registerSchema = z.object({
 name: z.string().nonempty({ message: "Name is required" }).min(3, { message: "Name must be at least 3 characters" }).max(30, { message: "Name is too long" }),

  email: z.string().nonempty({ message: "Email is required" }).email({ message: "Please enter a valid email address" }),

  password: z.string().nonempty({ message: "Password is required" }).min(6, { message: "Password must be at least 6 characters" }),

  rePassword: z.string().nonempty({ message: "Confirm password is required" }),

  phone: z.string().regex(/^01[0125]\d{8}$/, "must be a valid Egyptian phone number"),

}).refine((obj)=>{
  return obj.password === obj.rePassword } ,{
  error: "Passwords do not match",
  path: ["rePassword"],
})

export type registerSchemaType = z.infer<typeof registerSchema>