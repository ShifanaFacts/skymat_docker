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
            return new Response(
                JSON.stringify({ error: "Unsupported content type" }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
        }

        console.log("Payment Callback Data:", data);

        const { OrderID, PaymentID, Status, InvoiceID, TransID } = data;
        if (!OrderID || !PaymentID || !Status || !InvoiceID || !TransID) {
            return new Response(
                JSON.stringify({ error: "Missing required fields" }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
        }

        const checkoutCart = async () => {
            try {
                const response = await axios.post(
                    feAPI_opensection,
                    {
                        containerId: ["PGcheckout"],
                        txnId: TransID ?? "",
                    },
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (response) {
                    // Redirecting the user to a success page after payment
                    return NextResponse.redirect(`/online/cart?payment=${Status}&order_id=${OrderID}`);
                }
            } catch (err) {
                console.error("Error checkoutCart:", err.message);
                return new Response(
                    JSON.stringify({ error: "Failed to checkout cart" }),
                    {
                        status: 500,
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );
            }
        };

        if (TransID) {
            await checkoutCart();
        } else {
            return new Response(
                JSON.stringify({ error: "Missing transaction ID" }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
        }

        return new Response(
            JSON.stringify({
                message: "Callback processed successfully",
                data: data,
            }),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
    } catch (error) {
        console.error("Error processing callback:", error.message);

        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: {
                "Content-Type": "application/json",
            },
        });
    }
}
