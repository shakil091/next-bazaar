import { users } from "@/lib/data";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // Basic validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Please fill all fields." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists." },
        { status: 409 } // 409 Conflict
      );
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10); // 10 is the salt rounds

    // Create a new user
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
    };

    // Add user to the in-memory array
    users.push(newUser);

    // For debugging: log the users array to the server console
    console.log("Current users:", users);

    return NextResponse.json(
      { message: "User registered successfully!" },
      { status: 201 } // 201 Created
    );
  } catch (error) {
    console.error("Registration Error:", error); // Log the actual error
    return NextResponse.json(
      { message: "An error occurred during registration." },
      { status: 500 }
    );
  }
}
