import { NextResponse } from "next/server";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
  try {
    const body = await request.json();
    const userID = body?.userId;

    if (!userID) {
      return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
    }

    // Function to generate session token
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
          throw new Error("Failed to generate session token");
        }

        const result = await response.json();
        return result;
      } catch (error) {
        return null;
      }
    };

    // Generate the session token
    const sessionTokenResponse = await generateSessionToken();
    if (!sessionTokenResponse || sessionTokenResponse.response_code !== "200") {
      return NextResponse.json(
        { error: "Unable to generate session token" },
        { status: 500 }
      );
    }

    // Fetch cart details
    let cartTotal = null;
    const getCartDetails = async () => {
      if (userID) {
        try {
          const productsList = await axios.post(
            feAPI_opensection,
            {
              containerId: ["GetCartDetails"],
              customerID: userID,
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          if (productsList?.data?.[0]?.data?.cartItems) {
            const cartOverview =
              productsList?.data?.[0]?.data?.cartItems?.Table1;
            cartTotal = cartOverview;
          }
        } catch (err) {
          console.error("Error fetching products list: ", err);
          throw new Error("Failed to fetch cart details");
        }
      }
    };

    await getCartDetails();

    if (!cartTotal) {
      return NextResponse.json(
        { error: "Unable to fetch cart details" },
        { status: 500 }
      );
    }

    // Payment details object
    const postData = {
      versionNo: "VER4.0.0",
      invoice_id: "00001",
      refid: "9000036987",
      SessionToken: sessionTokenResponse?.token,
      mobileNo: "0558993906",
      amount: cartTotal?.[0]?.CART_TOTAL,
      custCode: "9779635760",
      emailId: "abhijith@facts.ae",
      addlNote1: "",
      addlNote2: "",
      addlNote3: "",
      addlNote4: "",
      callBackUrl: "https://skymat.vercel.app/api/pg/mswipe",
      requestId: "10401",
      linkValidity: "20",
    };

    const paymentResponse = await fetch(
      "https://gwuaeuat.mswipedemo.com:8112/IPG/IPGEpg/GetPaymentLink",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
        redirect: "follow",
      }
    );

    if (paymentResponse) {
      return NextResponse.json(paymentResponse);
      const errorDetails = await paymentResponse.json();
      console.error("Payment link error:", errorDetails);
      return NextResponse.json(
        { error: "Failed to fetch payment link", details: errorDetails },
        { status: 500 }
      );
    }

    const result = await paymentResponse.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error processing payment:", error);
    return NextResponse.json(
      { error: "Failed to process payment", details: error.message },
      { status: 500 }
    );
  }
}
