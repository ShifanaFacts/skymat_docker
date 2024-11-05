import { NextResponse } from "next/server";
import axios from "axios";
import { encryptData } from '../../../../utils/encrypt';

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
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
                        user_name: "9000036987",
                        user_pwd: "SAURABH~DsD@111023",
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
                    ipgid: ipgid,
                }
            );

            if (response && response.data) {
                console.log("Payment status: ", response.data);
                console.log({ refid, sessiontoken: token, ipgid });
                return NextResponse.json(response.data);
            } else {
                return NextResponse.json({ error: "No data returned" }, { status: 404 });
            }
        } catch (error) {
            console.error("Error getting payment status: ", error);
            return NextResponse.json({ error: "Failed to get payment status" }, { status: 500 });
        }
    };

    try {
        const sessionTokenResponse = await generateSessionToken();

        // Check if the session token was generated successfully
        if (!sessionTokenResponse || sessionTokenResponse.response_code !== "200") {
            return NextResponse.json(
                { error: "Unable to generate session token" },
                { status: 500 }
            );
        }

        // Encrypt the transaction ID
        const encryptedTID = encryptData('IPG000000021243');

        // Call getPaymentStatus with the correct parameters
        const paymentDetails = await getPaymentStatus("9000036987", sessionTokenResponse.token, encryptedTID);

        // Return the payment details response
        return paymentDetails; 
    } catch (error) {
        console.error("Error in POST request: ", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
