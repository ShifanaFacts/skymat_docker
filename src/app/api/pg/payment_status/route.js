import { NextResponse } from "next/server";
import axios from "axios";
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
    const body = await request.json();
    const txnId = body?.txnid;

    if (!txnId) {
        return NextResponse.json(
            { error: "Transaction ID is required" },
            { status: 400 }
        );
    }

    const generateSessionToken = async () => {
        try {
            const response = await fetch(
                "https://gwuaeuat.mswipedemo.com:8112/MswipeGenericAPI/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        user_name: process.env.NEXT_PUBLIC_PG_USER_NAME,
                        user_pwd: process.env.NEXT_PUBLIC_PG_USER_PWD,
                    }),
                    redirect: "follow",
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Session Token Error Response:", errorText);
                throw new Error("Failed to generate session token: " + errorText);
            }

            return await response.json();
        } catch (error) {
            console.error("Error generating session token:", error.message);
            throw new Error("Unable to generate session token");
        }
    };

    const getPaymentStatus = async (refid, token, ipgid) => {
        try {
            const response = await axios.post(
                "https://gwuaeuat.mswipedemo.com:8112/IPG/IPGEpg/CheckStatus",
                {
                    refid: refid,
                    sessiontoken: token,
                    ipgid: ipgid?.toString(),
                }
            );

            if (response && response.data) {
                return NextResponse.json(response.data);
            } else {
                return NextResponse.json(
                    { error: "No data returned" },
                    { status: 204 }
                );
            }
        } catch (error) {
            console.error("Error getting payment status: ", error);
            return NextResponse.json(
                { error: "Failed to get payment status" },
                { status: 500 }
            );
        }
    };

    try {
        const sessionTokenResponse = await generateSessionToken();

        if (!sessionTokenResponse || sessionTokenResponse.response_code !== "200") {
            return NextResponse.json(
                { error: "Unable to generate session token" },
                { status: 500 }
            );
        }


        const paymentDetails = await getPaymentStatus(
            "9000036987",
            sessionTokenResponse.token,
            txnId
        );

        return paymentDetails;
    } catch (error) {
        console.error("Error in POST request: ", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
