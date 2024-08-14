import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: {
        paddingTop: 40,
        paddingBottom: 40,
        paddingHorizontal: 50,
        fontSize: 12,
        fontFamily: 'Helvetica',
        border: '1px solid #000',
    },
    header: {
        marginBottom: 20,
        paddingBottom: 10,
        borderBottom: '1px solid #000',
        textAlign: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 50,
        right: 50,
        fontSize: 10,
        textAlign: 'center',
        borderTop: '1px solid #000',
        paddingTop: 10,
    },
    section: {
        marginBottom: 20,
    },
    orderDetailsTable: {
        marginBottom: 10,
        // border: '1px solid #000',
        borderRadius: 5,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#f2f2f2',
        padding: 8,
        // borderBottom: '1px solid #000',
    },
    tableRow: {
        flexDirection: 'row',
        padding: 8,
        // borderBottom: '1px solid #000',
    },
    tableCell: {
        flex: 1,
        textAlign: 'start',
        paddingHorizontal: 4,
        fontSize: 8
    },
    tableCellRight: {
        flex: 1,
        textAlign: 'right',
        paddingHorizontal: 4,
        fontSize: 8
    },
    tableRowAlternate: {
        flexDirection: 'row',
        padding: 8,
        backgroundColor: '#f9f9f9',
        // borderBottom: '1px solid #000',
    },
    totalsRow: {
        flexDirection: 'row',
        padding: 8,
        backgroundColor: '#f2f2f2',
        justifyContent: 'flex-end',
    },
    textBold: {
        fontWeight: 'bold',
        fontSize: 22
    },

    textHeading: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    orderDetails:{
        fontSize: 8,
    }

});

const OrderPDF = ({ orderDetails, orderId }) => {
    // Calculate totals

    console.log(orderDetails, 'orderDetails')
    const totalAmount = orderDetails.reduce((sum, item) => sum + item.SALDET_AMOUNT, 0);
    const totalVat = orderDetails.reduce((sum, item) => sum + item.SALDET_VAT_AMOUNT, 0);
    const grandTotal = totalAmount + totalVat;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.textBold}>SKYMAT</Text>
                    <Text style={styles.textHeading}>UMM AL QUWAIN</Text>
                    <Text style={styles.textHeading}>06 76 72327</Text>
                    <Text style={styles.textHeading}>info@skymat.co</Text>
                </View>

                {/* Order Details Table */}
                <View style={styles.section}>
                    <Text style={{ fontSize: 12,marginBottom:5 }}>Order Details</Text>
                    <Text style={styles.orderDetails}>Order Id: {orderId}</Text>
                    <Text style={{...styles.orderDetails,marginBottom:5}}>Date: {orderDetails?.[0]?.SALDET_DOCDATE?.split('T')?.[0]}</Text>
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
                                Subtotal: {totalAmount.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.totalsRow}>
                            <Text style={styles.tableCellRight}>
                                Total VAT: {totalVat.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.totalsRow}>
                            <Text style={styles.tableCellRight}>
                                Grand Total: {grandTotal.toFixed(2)}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text>Thank you for your business!</Text>
                    <Text>info@skymat.co</Text>
                </View>
            </Page>
        </Document>
    );
};

export default OrderPDF;
