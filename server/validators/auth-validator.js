const { z } = require("zod");

//  creating an object schema
const signupSchema = z.object({
  username: z
    .string({ required_error: "UserName is required" })
    .trim()
    .min(3, { message: "Username must be atleast of 3 characters" })
    .max(100, { message: "Username must not be more then 100 characcters" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Please Enter Email Address" })
    .min(3, { message: "Email must be atleast of 3 characters" })
    .max(100, { message: "Email must not be more then 100 characcters" }),
  phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone must be atleast of 10 characters" })
    .max(20, { message: "Phone must not be more then 100 characcters" }),
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must be atleast of 6 characters" })
    .max(100, { message: "Password must not be more then 100 characcters" }),
});

const signinSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Please Enter Email Address" })
    .min(3, { message: "Email must be atleast of 3 characters" })
    .max(100, { message: "Email must not be more then 100 characcters" }),
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must be atleast of 6 characters" })
    .max(100, { message: "Password must not be more then 100 characcters" }),
});

module.exports = { signupSchema, signinSchema };
