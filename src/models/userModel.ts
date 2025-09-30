import { Schema, Document , models, model} from 'mongoose';
import bcryptjs from 'bcryptjs';

export interface IUser extends Document {
  _id: string;
  firstname: string;
  lastname: string;
  username: string;
  day: string;
  month: string;
  year: string;
  phone: string;
  email: string;
  password?: string;
  provider?: string;
  providerId?: string;
  role: 'user' | 'admin';
  image?: string;
  emailVerified?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    firstname: { type: String, trim: true },
    lastname: { type: String, trim: true },
    username: { type: String, trim: true, lowercase: true },
    day: { type: String, default: null },
    month: { type: String, default: null },
    year: { type: String, default: null },
    phone: { type: String, trim: true, default: null },
    email: { type: String, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    provider: { type: String, default: "credentials" },
    providerId: { type: String },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    image: { type: String },
    emailVerified: { type: Date },
  },
  { timestamps: true }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  try {
    const salt = await bcryptjs.genSalt(12);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  if (!this.password) return false;
  return bcryptjs.compare(candidatePassword, this.password);
};

// ✅ Explicitly bind to "users" collection
export default models?.User || model<IUser>('User', UserSchema, 'users');
