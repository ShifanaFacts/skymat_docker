"use client";
import { useRef, useState } from "react";
import {
  Button,
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  useMediaQuery,
  Text,
  Box,
} from "@chakra-ui/react";
import { IoMdClose } from "react-icons/io";

const ConfirmDialogue = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  body,
  confirmText,
  cancelText,
  cardItem,
  extraText,
  handleReturnItem,
  theItemCanceled,
  setProductRetruned,
}) => {
  const cancelRef = useRef();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const renderProductDialog = () => (
    <>
      <AlertDialogBody
        display="flex"
        flexDirection="column"
        justifyContent="center"
        padding="2rem"
        gap={5}
      >
        <Box
          fontSize="1.6em"
          fontWeight="600"
          display="flex"
          justifyContent="flex-end"
          cursor="pointer"
          onClick={onClose}
        >
          <IoMdClose />
        </Box>
        <Text fontSize="1.2em" fontWeight="600">
          {body}
        </Text>
        <Text fontSize="1.1em" color="#aeaeae">
          {extraText}
        </Text>
      </AlertDialogBody>
      <AlertDialogFooter
        display="flex"
        flexDirection="row"
        justifyContent="space-between"
      >
        <Button
          colorScheme="blue"
          width="100%"
          ml={3}
          onClick={() => {
            handleReturnItem();
          }}
        >
          {confirmText}
        </Button>
      </AlertDialogFooter>
    </>
  );

  const renderProductCanceled = () => (
    <>
      <AlertDialogBody
        display="flex"
        flexDirection="column"
        justifyContent="center"
        padding="2rem"
        gap={5}
      >
        <Box
          fontSize="1.6em"
          fontWeight="600"
          display="flex"
          justifyContent="flex-end"
          cursor="pointer"
          onClick={onClose}
        >
          <IoMdClose />
        </Box>
        <Text fontSize="1.2em" fontWeight="600">
          Cancel Successfull
        </Text>
        <Text fontSize="1.1em" color="#aeaeae">
          Find out your refund dates,amount in Refund details page
        </Text>
      </AlertDialogBody>
      <AlertDialogFooter
        display="flex"
        flexDirection="row"
        justifyContent="space-between"
      >
        <Button
          colorScheme="blue"
          width="100%"
          ml={3}
          onClick={() => {
            onClose();
            setTheItemsCanceled("productCanceled");
          }}
        >
          Track Refund
        </Button>
      </AlertDialogFooter>
    </>
  );
  const renderProductRetruned = () => (
    <>
      <AlertDialogBody
        display="flex"
        flexDirection="column"
        justifyContent="center"
        padding="2rem"
        gap={5}
      >
        <Box
          fontSize="1.6em"
          fontWeight="600"
          display="flex"
          justifyContent="flex-end"
          cursor="pointer"
          onClick={onClose}
        >
          <IoMdClose />
        </Box>
        <Text fontSize="1.2em" fontWeight="600">
          Are you sure you need to retrun the product
        </Text>
        <Text fontSize="1.1em" color="#aeaeae">
          it Can't be undo
        </Text>
      </AlertDialogBody>
      <AlertDialogFooter
        display="flex"
        flexDirection="row"
        justifyContent="space-between"
      >
        <Button
          colorScheme="blue"
          width="100%"
          ml={3}
          onClick={() => {
            onClose();
            setProductRetruned(true);
          }}
        >
          Item Return
        </Button>
      </AlertDialogFooter>
    </>
  );
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      isOpen={isOpen}
      isCentered
      size={isLargerThan576 ? "lg" : "xs"}
    >
      <AlertDialogOverlay
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
        }}
      />
      <AlertDialogContent textAlign="center">
        {cardItem === "productToBeCancel" && !theItemCanceled ? (
          renderProductDialog()
        ) : cardItem === "productToBeCancel" && theItemCanceled ? (
          renderProductCanceled()
        ) : cardItem === "productReturn" ? (
          renderProductRetruned()
        ) : (
          <>
            <AlertDialogHeader display="flex" justifyContent="center">
              {title}
            </AlertDialogHeader>
            <AlertDialogBody display="flex" justifyContent="center">
              {body}
            </AlertDialogBody>
            <AlertDialogFooter
              display="flex"
              flexDirection="row"
              justifyContent="space-between"
            >
              <Button ref={cancelRef} onClick={onClose}>
                {cancelText}
              </Button>
              <Button colorScheme="red" ml={3} onClick={onConfirm}>
                {confirmText}
              </Button>
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDialogue;
