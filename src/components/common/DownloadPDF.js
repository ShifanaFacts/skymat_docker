'use client'
import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import OrderPDF from '@/utils/OrderPDF';
import styles from '@/styles/styles';


const DownloadPDFButton = ({ orderDetails, orderId ,customer}) => (
    <div>
        <PDFDownloadLink style={{
            fontWeight: "500",
            color: styles.colors.blue[600],
            textDecoration: "underline",
            cursor: "pointer",
        }} document={<OrderPDF orderDetails={orderDetails} orderId={orderId} customer={customer} />} fileName="order-details.pdf">
            {({ blob, url, loading, error }) =>
                loading ? 'Loading document...' : 'Download'
            }
        </PDFDownloadLink>
    </div>
);

export default DownloadPDFButton;
