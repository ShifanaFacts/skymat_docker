import { NextResponse } from "next/server";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

export async function POST(request) {
  try {
    const body = await request.json();
    const userID = body?.userId;

    // Check if userID is provided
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

        const result = await response.json();
        return result;
      } catch (error) {
        console.error("Error generating session token:", error.message);
        throw new Error("Unable to generate session token");
      }
    };

    const sessionTokenResponse = await generateSessionToken();
    if (!sessionTokenResponse || sessionTokenResponse.response_code !== "200") {
      return NextResponse.json(
        { error: "Unable to generate session token" },
        { status: 500 }
      );
    }

    // Function to get cart details
    let cartTotal = null;
    const getCartDetails = async () => {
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
          const cartOverview = productsList?.data?.[0]?.data?.cartItems?.Table1;
          cartTotal = cartOverview;
        } else {
          throw new Error("No cart items found");
        }
      } catch (err) {
        console.error("Error fetching cart details: ", err.message);
        throw new Error("Failed to fetch cart details");
      }
    };

    await getCartDetails();

    if (!cartTotal) {
      return NextResponse.json(
        { error: "Unable to fetch cart details" },
        { status: 500 }
      );
    }

    // data for the payment link request
    const postData = {
      versionNo: "VER4.0.0",
      invoice_id: "00001",
      refid: process.env.NEXT_PUBLIC_PG_REF_ID,
      SessionToken: sessionTokenResponse?.token,
      mobileNo: "0558993906",
      amount: cartTotal?.[0]?.CART_TOTAL?.toString(),
      custCode: "9779635760",
      emailId: "abhijith@facts.ae",
      addlNote1: "",
      addlNote2: "",
      addlNote3: "",
      addlNote4: "",
      callBackUrl: `${process.env.NEXT_PUBLIC_PG_CALLBACK}/api/pg/mswipe`,
      requestId: Math.floor(Math.random() * 1000000000).toString(),
      linkValidity: "20",
    };

    //generate payment link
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

    if (!paymentResponse.ok) {
      const errorText = await paymentResponse.text();
      console.error("Payment Link Error Response:", errorText);
      throw new Error("Failed to generate payment link: " + errorText);
    }

    const result = await paymentResponse.json();
    return NextResponse.json(result);

  } catch (error) {
    console.error("Error processing payment:", error.message);
    return NextResponse.json(
      { error: "Failed to process payment", details: error.message },
      { status: 500 }
    );
  }
}
