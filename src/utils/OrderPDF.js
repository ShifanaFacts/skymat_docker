import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontSize: 10,
        fontFamily: 'Helvetica',
    },
    header: {
        textAlign: 'center',
        marginBottom: 20,
        borderBottom: '2px solid #D1D1D1',
        paddingBottom: 10,
    },
    headerText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerSubText: {
        fontSize: 10,
        marginTop: 5,
    },
    section: {
        marginBottom: 20,
    },
    orderInfo: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    orderInfoText: {
        marginBottom: 5,
    },
    boldText: {
        fontWeight: 'bold',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F3F3F3',
        borderBottom: '1px solid #D1D1D1',
        padding: 8,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottom: '1px solid #E6E6E6',
        padding: 8,
    },
    tableRowAlternate: {
        flexDirection: 'row',
        backgroundColor: '#FBFBFB',
        borderBottom: '1px solid #E6E6E6',
        padding: 8,
    },
    tableCell: {
        flex: 1,
        textAlign: 'left',
        paddingHorizontal: 5,
    },
    tableCellRight: {
        flex: 1,
        textAlign: 'right',
        paddingHorizontal: 5,
    },
    totalsRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 8,
        backgroundColor: '#F3F3F3',
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 40,
        right: 40,
        fontSize: 8,
        textAlign: 'center',
        borderTop: '1px solid #D1D1D1',
        paddingTop: 5,
    },
});

const OrderPDF = ({ orderDetails, orderId }) => {
    const totalAmount = orderDetails.reduce((sum, item) => sum + item.SALDET_AMOUNT, 0);
    const totalVat = orderDetails.reduce((sum, item) => sum + item.SALDET_VAT_AMOUNT, 0);
    const grandTotal = totalAmount + totalVat;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerText}>SKYMAT</Text>
                    <Text style={styles.headerSubText}>Umm Al Quwain | 06 76 72327 | info@skymat.co</Text>
                </View>

                {/* Order Info */}
                <View style={styles.section}>
                    <View style={styles.orderInfo}>
                        <View>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Order ID:</Text> {orderId}
                            </Text>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Date:</Text> {orderDetails?.[0]?.SALDET_DOCDATE?.split('T')?.[0]}
                            </Text>
                        </View>
                        {/* <View>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Customer:</Text> John Doe
                            </Text>
                            <Text style={styles.orderInfoText}>
                                <Text style={styles.boldText}>Contact:</Text> +971 55 123 4567
                            </Text>
                        </View> */}
                    </View>
                </View>

                {/* Order Details Table */}
                <View style={styles.section}>
                    <View style={styles.tableHeader}>
                        <Text style={styles.tableCell}>Item</Text>
                        <Text style={styles.tableCell}>Quantity</Text>
                        <Text style={styles.tableCellRight}>Rate</Text>
                        <Text style={styles.tableCellRight}>Amount</Text>
                        <Text style={styles.tableCellRight}>VAT</Text>
                    </View>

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
                                {item.SALDET_VAT_AMOUNT.toFixed(2)} ({item.SALDET_VAT_PERCENTAGE}%)
                            </Text>
                        </View>
                    ))}

                    {/* Totals */}
                    <View style={styles.totalsRow}>
                        <Text>
                            <Text style={styles.boldText}>Subtotal:</Text> {totalAmount.toFixed(2)}
                        </Text>
                    </View>
                    <View style={styles.totalsRow}>
                        <Text>
                            <Text style={styles.boldText}>Total VAT:</Text> {totalVat.toFixed(2)}
                        </Text>
                    </View>
                    <View style={styles.totalsRow}>
                        <Text>
                            <Text style={styles.boldText}>Grand Total:</Text> {grandTotal.toFixed(2)}
                        </Text>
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
