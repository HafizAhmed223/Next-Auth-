import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// export const connectDB = async () => {
//   try {
//     if (mongoose.connections && mongoose.connections[0].readyState) {
//       console.log("Already connected to MongoDB")
//       return
//     }
//     await mongoose.connect(process.env.MONGODB_URI as string,
//       {
//         dbName: "test"
//       })
//     console.log("Connected to MongoDB")
//   }
//   catch (error) {
//     console.log("Error connecting to MongoDB", error)
//   }
// }