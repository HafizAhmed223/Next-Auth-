// "use server";

// import connectDB  from "@/lib/mongodb"
// import User from "@/models/userModel"
// import { hash } from "bcryptjs"

// export async function credentialsSignup(formData: FormData) {
//   const email = formData.get("email") as string | undefined
//   const password = formData.get("password") as string | undefined
//   const name = formData.get("name") as string | undefined

//   if (!email || !password || !name) {
//     return { error: "Missing required fields" }
//   }

//   await connectDB()

//   const existingUser = await User.findOne({ email })
//   if (existingUser) {
//     return { error: "User already exists" }
//   }

//   const hashedPassword = await hash(password, 10)
//   await User.create({ email, password: hashedPassword, name })

//   return { success: true }
// }