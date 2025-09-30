import { DefaultSession, DefaultUser } from 'next-auth';
import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      firstname: string;
      lastname: string;
      username: string;
      phone: string;
      role: string;
    } & DefaultSession['user'];
  }

  interface User extends DefaultUser {
    firstname: string;
    lastname: string;
    username: string;
    phone: string;
    role: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id: string;
    firstname: string;
    lastname: string;
    username: string;
    phone: string;
    role: string;
  }
}