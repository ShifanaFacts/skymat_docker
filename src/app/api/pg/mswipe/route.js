import { NextResponse } from "next/server";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
    try {
        const contentType = request.headers.get("Content-Type") || "";
        let data;

        if (contentType.includes("application/json")) {
            data = await request.json();
        } else if (contentType.includes("application/x-www-form-urlencoded")) {
            const formData = await request.formData();
            data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
        } else {
            return new Response(JSON.stringify({ error: "Unsupported content type" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const { OrderID, PaymentID, Status, InvoiceID, TransID } = data;
        if (!OrderID || !PaymentID || !Status || !InvoiceID || !TransID) {
            return new Response(JSON.stringify({ error: "Missing required fields" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const checkoutCart = async () => {
            try {
                const response = await axios.post(
                    feAPI_opensection,
                    {
                        containerId: ["PGcheckout"],
                        txnId: TransID ?? "",
                        orderID: OrderID
                    },
                    { headers: { "Content-Type": "application/json" } }
                );
                if (response?.statusText === "OK") {
                    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_PG_CALLBACK}/online/payment/${Status}/${OrderID}`);
                } else {
                    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_PG_CALLBACK}/online/payment/failed/${OrderID}`);
                    return new Response(JSON.stringify({ error: "Failed to checkout cart" }), {
                        status: 500,
                        headers: { "Content-Type": "application/json" },
                    });
                }
            } catch (err) {
                console.error("Error in checkoutCart:", err.message);
                return new Response(JSON.stringify({ error: "Failed to checkout cart" }), {
                    status: 500,
                    headers: { "Content-Type": "application/json" },
                });
            }
        };

        if (TransID) {
            return await checkoutCart(); // Ensure `checkoutCart` result is returned
        } else {
            return new Response(JSON.stringify({ error: "Missing transaction ID" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

    } catch (error) {
        console.error("Error processing callback:", error.message);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
