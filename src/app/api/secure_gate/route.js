import { NextResponse } from "next/server";
import axios from "axios";
import jwt from "jsonwebtoken";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
  try {
    const authHeader = request.headers.get("Authorization");
    const origin = request.headers.get("origin");

    const allowedOrigin =
      process.env.NEXT_PUBLIC_APP_URL

    if (origin !== allowedOrigin && allowedOrigin !== '*') {
      return NextResponse.json(
        { error: "Forbidden: Requests from this origin are not allowed." },
        { status: 403 }
      );
    }

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Unauthorized: Missing or invalid token" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    const verifyToken = (token) => {
      try {
        const decoded = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SCT);
        return decoded;
      } catch (err) {
        console.error("Token verification failed:", err.message);
        return null;
      }
    };

    if (!verifyToken(token)) {
      return NextResponse.json(
        { error: "Unauthorized: token invalid" ,sct:process.env.NEXT_PUBLIC_JWT_SCT},
        { status: 401 }
      );
    }


    const body = await request.json();

    const response = await axios.post(feAPI_opensection, body);

    if (response?.data) {
      return NextResponse.json(response.data);
    }
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "An error occurred while processing your request." },
      { status: 500 }
    );
  }
}
