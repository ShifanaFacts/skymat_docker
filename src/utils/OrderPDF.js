import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { parseISO, format } from 'date-fns';

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontSize: 10,
        fontFamily: 'Helvetica',
        backgroundColor: '#F7F9FC', // Soft light blue background
    },
    header: {
        backgroundColor: '#0A5EAD', // Deep blue background
        color: 'white',
        textAlign: 'center',
        padding: 15,
        marginBottom: 20,
        borderRadius: 5,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    headerSubText: {
        fontSize: 10,
        opacity: 0.8,
    },
    section: {
        marginBottom: 20,
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 15,
        boxShadow: '0 2 5 rgba(0,0,0,0.1)', // Subtle shadow
    },
    orderInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        borderBottom: '1px solid #E0E0E0',
        paddingBottom: 10,
    },
    orderInfoText: {
        marginBottom: 5,
        fontSize: 9,
    },
    boldText: {
        fontWeight: 'bold',
        color: '#0A5EAD', // Matching header color
    },
    table: {
        width: '100%',
        borderRadius: 8,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#0A5EAD',
        color: 'white',
        padding: 10,
    },
    tableHeaderCell: {
        flex: 1,
        textAlign: 'left',
        fontWeight: 'bold',
    },
    tableRow: {
        flexDirection: 'row',
        borderBottom: '1px solid #E6E6E6',
        padding: 10,
        backgroundColor: 'white',
    },
    tableRowAlternate: {
        flexDirection: 'row',
        borderBottom: '1px solid #E6E6E6',
        padding: 10,
        backgroundColor: '#F7F9FC', // Light blue alternate row
    },
    tableCell: {
        flex: 1,
        textAlign: 'left',
    },
    tableCellRight: {
        flex: 1,
        textAlign: 'right',
    },
    totalsSection: {
        backgroundColor: '#F7F9FC',
        borderRadius: 8,
        padding: 15,
        marginTop: 10,
    },
    totalsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 40,
        right: 40,
        fontSize: 8,
        textAlign: 'center',
        color: '#666',
        borderTop: '1px solid #E0E0E0',
        paddingTop: 10,
    },
});

const OrderPDF = ({ orderDetails, orderId, customer = '' }) => {
    const totalAmount = orderDetails.reduce((sum, item) => sum + item.SALDET_AMOUNT, 0);
    const totalVat = orderDetails.reduce((sum, item) => sum + item.SALDET_VAT_AMOUNT, 0);
    const grandTotal = totalAmount + totalVat;

    const formattedDate = orderDetails?.[0]?.SALDET_DOCDATE 
  ? format(parseISO(orderDetails[0].SALDET_DOCDATE), 'MMM d, yyyy') 
  : 'Date not available';
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerText}>SKYMAT BUILDING MATERIALS LLC</Text>
                    <Text style={styles.headerSubText}>Umm Al Quwain | Sharjah | 06 76 72327 | info@skymat.co</Text>
                </View>

                {/* Order Info */}
                <View style={styles.section}>
                    <View style={styles.orderInfo}>
                        <View>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Order ID: </Text>{orderId}
                            </Text>
                            <Text style={styles.orderInfoText}>
                            <Text style={styles.boldText}>Date: </Text>{formattedDate}
                            </Text>
                        </View>
                        <View>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Customer: </Text>{customer}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Order Details Table */}
                <View style={styles.section}>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Item</Text>
                        <Text style={styles.tableHeaderCell}>Quantity</Text>
                        <Text style={[styles.tableHeaderCell, { textAlign: 'right' }]}>Rate</Text>
                        <Text style={[styles.tableHeaderCell, { textAlign: 'right' }]}>Amount</Text>
                        <Text style={[styles.tableHeaderCell, { textAlign: 'right' }]}>VAT</Text>
                    </View>

                    {orderDetails.map((item, index) => (
                        <View
                            key={index}
                            style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlternate}
                        >
                            <Text style={[styles.tableCell, { flex: 2 }]}>{item.SALDET_STOCK_DESC}</Text>
                            <Text style={styles.tableCell}>{item.SALDET_QTY}</Text>
                            <Text style={[styles.tableCellRight]}>{item.SALDET_RATE.toFixed(2)}</Text>
                            <Text style={styles.tableCellRight}>{item.SALDET_AMOUNT.toFixed(2)}</Text>
                            <Text style={styles.tableCellRight}>
                                {item.SALDET_VAT_AMOUNT.toFixed(2)} ({item.SALDET_VAT_PERCENTAGE}%)
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Totals Section */}
                <View style={styles.totalsSection}>
                    <View style={styles.totalsRow}>
                        <Text style={styles.boldText}>Subtotal:</Text>
                        <Text>{totalAmount.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalsRow}>
                        <Text style={styles.boldText}>Total VAT:</Text>
                        <Text>{totalVat.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalsRow}>
                        <Text style={styles.boldText}>Delivery Charge:</Text>
                        <Text>{(10).toFixed(2)}</Text>
                    </View>
                    <View style={[styles.totalsRow, { borderTop: '1px solid #0A5EAD', paddingTop: 5, marginTop: 5 }]}>
                        <Text style={[styles.boldText, { fontSize: 12 }]}>Grand Total:</Text>
                        <Text style={{ fontWeight: 'bold', fontSize: 12 }}>{(Number(grandTotal) + 10).toFixed(2)}</Text>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text>Thank you for your business!</Text>
                    <Text>If you have any questions, contact us at info@skymat.co</Text>
                </View>
            </Page>
        </Document>
    );
};

export default OrderPDF;