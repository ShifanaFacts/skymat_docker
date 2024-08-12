import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SCT;

export async function POST(request) {
  const { username, password } = await request.json();

  // Fetch user from the database
  // const user = await User.findOne({ username });

  // For demonstration, let's assume we found a user
  const user = { username: 'exampleUser', password: '$2a$12$XyzHashedPassword' }; // Replace with real hashed password

  if (!user) {
    return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
  }

  // Compare the password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return new Response(JSON.stringify({ error: 'Invalid credentials' }), { status: 401 });
  }

  // Generate JWT token
  const token = jwt.sign({ id: user._id, username: user.username }, SECRET_KEY, { expiresIn: '1h' });

  // Return the token
  return new Response(JSON.stringify({ token }), { status: 200 });
}
