import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Users, Lock, Smartphone } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Modern Authentication
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Built for Production
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A complete authentication system with NextAuth v5, MongoDB, TypeScript, and modern UI components.
            Features credential authentication, social logins, and role-based access control.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link href="/auth/signin">
                Sign In
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3" asChild>
              <Link href="/auth/signup">
                Create Account
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Shield className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>Secure Authentication</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                JWT tokens in HTTP-only cookies with bcrypt password hashing
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
              <CardTitle>Social Login</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Google and Apple OAuth integration with seamless user experience
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Lock className="w-12 h-12 mx-auto text-purple-600 mb-4" />
              <CardTitle>Protected Routes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Role-based access control with middleware protection
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Smartphone className="w-12 h-12 mx-auto text-green-600 mb-4" />
              <CardTitle>Modern UI</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Responsive design with Tailwind CSS and shadcn/ui components
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Technology Stack */}
        <Card className="bg-white/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Technology Stack</CardTitle>
            <CardDescription>
              Built with modern tools and best practices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-black text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  N
                </div>
                <p className="font-semibold">Next.js 13</p>
                <p className="text-sm text-gray-600">App Router</p>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  TS
                </div>
                <p className="font-semibold">TypeScript</p>
                <p className="text-sm text-gray-600">Type Safety</p>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-green-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  M
                </div>
                <p className="font-semibold">MongoDB</p>
                <p className="text-sm text-gray-600">Mongoose ODM</p>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  A
                </div>
                <p className="font-semibold">NextAuth v5</p>
                <p className="text-sm text-gray-600">Authentication</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
