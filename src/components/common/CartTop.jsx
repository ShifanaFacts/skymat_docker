'use client'
import React from 'react'
import styles from '@/styles/styles'

const CartTop = () => {
    return (
        <styles.styledElements.FlexContainer 
        shadow={styles.shadows.primary}
        p={styles.paddings.medium}
        br={styles.radius.small}
        bgc="#fff"
        m="0px 0px 10px 0px"
        position="sticky"
        top="100px"
        >

            cart top
        </styles.styledElements.FlexContainer>
    )
}

export default CartTop