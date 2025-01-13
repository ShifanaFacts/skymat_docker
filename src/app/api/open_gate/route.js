import { NextResponse } from "next/server";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;


export async function POST(request) {
  try {
    const origin = request.headers.get("origin");

    const allowedOrigin = process.env.NEXT_PUBLIC_APP_URL;

    if (origin !== allowedOrigin && allowedOrigin !== '*') {
      return NextResponse.json(
        { error: "Forbidden: Requests from this origin are not allowed." },
        { status: 403 }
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
