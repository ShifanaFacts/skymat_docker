import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

const SnackbarWrap = styled.div`
  position: fixed;
  // top: ${(props) => (props.top ? '10px' : 'auto')};
  bottom: ${(props) => (props.bottom ? '10px' : 'auto')};
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  transition: opacity 0.3s ease-out;
`

const MessageBar = styled.div`
  background-color: ${(props) =>
    props.background === 'success'
      ? '#4caf50'
      : props.background === 'error'
      ? '#f44336'
      : '#ff9800'};
  color: white;
  padding: 10px;
  border-radius: 5px;
  width: 300px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  opacity: ${(props) => (props.show ? 1 : 0)};
  transition: opacity 0.5s ease;
`

const CloseButton = styled.span`
  cursor: pointer;
  font-size: 16px;
  padding-left: 10px;
`

const CustomSnackBar = ({ message, variant = 'default', autoDismiss = true, duration = 300000, top = true, bottom = false }) => {
  const [show, setShow] = useState(true)

  // Auto-dismiss functionality
  // useEffect(() => {
  //   if (autoDismiss) {
  //     const timer = setTimeout(() => {
  //       setShow(false)
  //     }, duration)

  //     return () => clearTimeout(timer)
  //   }
  // }, [autoDismiss, duration])

  // Function to manually close the Snackbar
  const handleClose = () => {
    setShow(false)
  }

  return (
    <SnackbarWrap top={top} bottom={bottom}>
      <MessageBar background={variant} show={show}>
        <span>{message}</span>
        <CloseButton onClick={handleClose}>×</CloseButton>
      </MessageBar>
    </SnackbarWrap>
  )
}

export default CustomSnackBar
