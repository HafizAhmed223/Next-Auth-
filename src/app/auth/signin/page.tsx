// import { auth, signIn } from "@/lib/auth";
// import { LoginForm } from "@/components/client/login-form";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import Link from "next/link";
// import { redirect } from "next/navigation";

// const Page = async () => {
//   const session = await auth();
//   if (session?.user) redirect("/");

//   return (
//     <div className="flex items-center justify-center h-dvh py-6">
//       <Card>
//         <CardHeader>
//           <CardTitle>Login </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <LoginForm />
//         </CardContent>
//         <CardFooter className="flex flex-col gap-4">
//           <span>Or</span>
//           <form
//             action={async () => {
//               "use server";
//               await signIn("google");
//             }}
//           >
//             <Button variant="outline">Login with Google</Button>
//           </form>
//           <Link href="/signup" className="mt-2">
//             Don&apos; have an account? Sign up
//           </Link>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// };

// export default Page;

import { SignInForm } from '@/components/auth/signin-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your account',
};

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <SignInForm />
    </div>
  );
}

