import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: {
        paddingTop: 40,
        paddingBottom: 40,
        paddingHorizontal: 50,
        fontSize: 12,
        fontFamily: 'Helvetica',
        border: '1px solid #D1D1D1', // Lighter border color
    },
    header: {
        marginBottom: 10,
        paddingBottom: 5,
        borderBottom: '1px solid #D1D1D1', // Lighter border for header
        textAlign: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 50,
        right: 50,
        fontSize: 8, // Reduced font size
        textAlign: 'center',
        borderTop: '1px solid #D1D1D1', // Lighter border for footer
        paddingTop: 5,
    },
    section: {
        marginBottom: 20,
    },
    orderDetailsTable: {
        marginBottom: 10,
        borderRadius: 5,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F8F8F8', // Subtle background color
        padding: 8,
        borderBottom: '1px solid #D1D1D1',
    },
    tableRow: {
        flexDirection: 'row',
        padding: 8,
        borderBottom: '1px solid #F1F1F1', // Lighter row separator
    },
    tableCell: {
        flex: 1,
        textAlign: 'left',
        paddingHorizontal: 4,
        fontSize: 8,
        lineHeight: 1.4,
    },
    tableCellRight: {
        flex: 1,
        textAlign: 'right',
        paddingHorizontal: 4,
        fontSize: 8,
        lineHeight: 1.4,
    },
    tableRowAlternate: {
        flexDirection: 'row',
        padding: 8,
        backgroundColor: '#F9F9F9',
    },
    totalsRow: {
        flexDirection: 'row',
        padding: 8,
        backgroundColor: '#F8F8F8', // Subtle background color
        justifyContent: 'flex-end',
    },
    textBold: {
        fontWeight: 'bold',
        fontSize: 18, // Reduced font size
    },
    textHeading: {
        fontSize: 12, // Reduced font size
        fontWeight: 'bold',
        marginBottom: 5,
    },
    textSmall: {
        fontSize:8, // Reduced font size
        fontWeight: 'bold',
        marginBottom: 5,
    },
    orderDetails: {
        fontSize: 8,
        marginBottom: 5,
    },
    boldText: {
        fontWeight: 'bold',
    },
    smallText: {
        fontSize: 8, // Reduced font size
    },
});

const OrderPDF = ({ orderDetails, orderId }) => {
    // Calculate totals
    const totalAmount = orderDetails.reduce((sum, item) => sum + item.SALDET_AMOUNT, 0);
    const totalVat = orderDetails.reduce((sum, item) => sum + item.SALDET_VAT_AMOUNT, 0);
    const grandTotal = totalAmount + totalVat;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.textBold}>SKYMAT</Text>
                    {/* <Text style={styles.textSmall}>UMM AL QUWAIN</Text>
                    <Text style={styles.textSmall}>06 76 72327</Text>
                    <Text style={styles.textSmall}>info@skymat.co</Text> */}
                </View>

                {/* Order Details Table */}
                <View style={styles.section}>
                    <Text style={styles.textHeading}>Order Details</Text>
                    <Text style={styles.orderDetails}>
                        <Text style={styles.boldText}>Order Id:</Text> {orderId}
                    </Text>
                    <Text style={styles.orderDetails}>
                        <Text style={styles.boldText}>Date:</Text> {orderDetails?.[0]?.SALDET_DOCDATE?.split('T')?.[0]}
                    </Text>

                    <View style={styles.orderDetailsTable}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableCell}>Item</Text>
                            <Text style={styles.tableCell}>Quantity</Text>
                            <Text style={styles.tableCellRight}>Rate</Text>
                            <Text style={styles.tableCellRight}>Amount</Text>
                            <Text style={styles.tableCellRight}>VAT</Text>
                        </View>

                        {/* Dynamically render table rows */}
                        {orderDetails.map((item, index) => (
                            <View
                                key={index}
                                style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlternate}
                            >
                                <Text style={styles.tableCell}>{item.SALDET_STOCK_DESC}</Text>
                                <Text style={styles.tableCell}>{item.SALDET_QTY}</Text>
                                <Text style={styles.tableCellRight}>{item.SALDET_RATE.toFixed(2)}</Text>
                                <Text style={styles.tableCellRight}>{item.SALDET_AMOUNT.toFixed(2)}</Text>
                                <Text style={styles.tableCellRight}>
                                    {item.SALDET_VAT_AMOUNT} ({item.SALDET_VAT_PERCENTAGE}%)
                                </Text>
                            </View>
                        ))}

                        {/* Totals Row */}
                        <View style={styles.totalsRow}>
                            <Text style={styles.tableCellRight}>
                                <Text style={styles.boldText}>Subtotal:</Text> {totalAmount.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.totalsRow}>
                            <Text style={styles.tableCellRight}>
                                <Text style={styles.boldText}>Total VAT:</Text> {totalVat.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.totalsRow}>
                            <Text style={styles.tableCellRight}>
                                <Text style={styles.boldText}>Grand Total:</Text> {grandTotal.toFixed(2)}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text>Thank you for your business!</Text>
                    <Text style={styles.smallText}>info@skymat.co</Text>
                </View>
            </Page>
        </Document>
    );
};

export default OrderPDF;
