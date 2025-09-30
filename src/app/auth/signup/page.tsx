// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import Link from "next/link"
// import { SignupForm } from "@/components/auth/signup-form"
// import { signIn } from "@/lib/auth"

// const Page = () => {
//   return (
//     <div className="flex items-center justify-center h-dvh py-6">
//       <Card>
//         <CardHeader>
//           <CardTitle>Sign Up</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <SignupForm />
//         </CardContent>
//         <CardFooter className="flex flex-col gap-4">
//           <span>Or</span>
//          <form
//             action={async () => {
//               "use server";
//               await signIn("google");
//             }}
//           >
//             <Button variant="outline">Login with Google</Button>
//           </form>
//           <Link href="/login" className="mt-2">
//             Already have an account? Log in
//           </Link>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }

// export default Page

import { SignUpForm } from '@/components/auth/signup-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Create a new account',
};

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <SignUpForm />
    </div>
  );
}