"use client";

import { AlertDialogContent } from "@radix-ui/react-alert-dialog";
import {
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialog,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogAction,
  AlertDialogOverlay,
} from "../ui/alert-dialog";

interface ConfirmModalProps {
  children: React.ReactNode;
  onConfirm: () => void;
}

const ConfirmModal = ({ children, onConfirm }: ConfirmModalProps) => {
  return (
    <AlertDialog >
    {/* Ensure the modal is triggered */}
    <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
    
    {/* Overlay to block background content */}
    <AlertDialogOverlay className="fixed inset-0 bg-white/85 z-50" />

    {/* Dialog content */}
    <AlertDialogContent className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md  mx-auto">
        <AlertDialogHeader>
          <AlertDialogTitle>Are you Sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This Action cannot be undone
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex justify-end mt-4">
          <AlertDialogCancel className="mr-2">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </div>
    </AlertDialogContent>
  </AlertDialog>
  );
};

export default ConfirmModal;
