'use client'
import { useRef } from 'react';
import {
  Button,
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  useMediaQuery,
} from '@chakra-ui/react';

const ConfirmDialogue = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  body,
  confirmText = 'Yes',
  cancelText = 'No',
}) => {
  const cancelRef = useRef();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      isOpen={isOpen}
      isCentered
      size={isLargerThan576?"md":"xs"}
    >
      <AlertDialogOverlay />
      <AlertDialogContent >
        <AlertDialogHeader display="flex" justifyContent="center">{title}</AlertDialogHeader>
        <AlertDialogBody display="flex" justifyContent="center">{body}</AlertDialogBody>
        <AlertDialogFooter display="flex" flexDirection="row" justifyContent="space-between">
          <Button ref={cancelRef} onClick={onClose}>
            {cancelText}
          </Button>
          <Button colorScheme="red" ml={3} onClick={onConfirm}>
            {confirmText}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};


export default ConfirmDialogue;
