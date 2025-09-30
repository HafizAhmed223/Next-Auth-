// "use server";

// import { signIn } from "@/lib/auth";
// import { AuthError } from "next-auth";

// export const credentialsLogin = async (email: string, password: string) => {
//   try {
//     const res = await signIn("credentials", {
//       email,
//       password,
//       redirect: false, // prevent NextAuth auto-redirect
//     });

//     if (res?.error) {
//       return res.error; // invalid credentials
//     }

//     return null; // success
//   } catch (error) {
//     if (error instanceof AuthError) {
//       return error.message;
//     }
//     return "Something went wrong";
//   }
// };
