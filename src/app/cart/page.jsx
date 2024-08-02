"use client"
import React from 'react';
import styles from '@/styles/styles';
import CartOverview from '@/sections/CartOverview';
import CartItems from '@/sections/CartItems';
import CartTop from '@/components/common/CartTop';

const Cart = () => {
    return (
        <styles.styledElements.FlexContainer  p={styles.paddings.xlarge} fldir="column" bgc={styles.colors.white[200]}>
        {/* <CartTop/> */}
            <styles.styledElements.FlexContainer jc="space-between" gap="20px">
                <CartItems/>
                <CartOverview/>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    )
}

export default Cart