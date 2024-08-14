'use client'
import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import OrderPDF from '@/utils/OrderPDF';
import styles from '@/styles/styles';

const orderDetails = {
    SALDET_DOCNO: "10",
    SALDET_STOCK_DESC: "AUTOMOTIVE MASKING TAPE (EASY) 1 X 20 YARDS (36 NOS/BOX)",
    SALDET_QTY: 1,
    SALDET_RATE: 31.9,
    SALDET_AMOUNT: 31.9,
    SALDET_VAT_AMOUNT: 1.595,
    SALDET_VAT_PERCENTAGE: 5,
    SALDET_CUSTOMER_REFDESC: "SPECTRUM GLASS & METAL INDUSTRIES FACTORY LLC"
};

const DownloadPDFButton = ({ orderDetails, orderId }) => (
    <div>
        <PDFDownloadLink style={{
            fontWeight: "500",
            color: styles.colors.blue[600],
            textDecoration: "underline",
            cursor: "pointer",
        }} document={<OrderPDF orderDetails={orderDetails} orderId={orderId} />} fileName="order-details.pdf">
            {({ blob, url, loading, error }) =>
                loading ? 'Loading document...' : 'Download'
            }
        </PDFDownloadLink>
    </div>
);

export default DownloadPDFButton;
