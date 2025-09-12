// Import Dependencies
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Fragment } from "react";

// Local Imports
import { Button } from "../Button";

// ----------------------------------------------------------------------

interface DialogBoxProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
    title: string;
    isOpen: boolean;
    saveButtonLabel?: string;
    onSave?: () => void;
    onClose: () => void;
}

export function DialogBox({
    size = "md",
    children,
    title,
    isOpen,
    saveButtonLabel = "Save",
    onSave,
    onClose,
}: DialogBoxProps) {

  // Size classes mapping
  const sizeClasses = {
    sm: "w-sm",
    md: "w-md", 
    lg: "w-lg",
    xl: "w-xl",
    "2xl": "w-2xl",
    "3xl": "w-3xl",
    "4xl": "w-4xl",
    "5xl": "w-5xl",
    "6xl": "w-6xl",
    "7xl": "w-xl"
  };

  return (
    <>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-5"
          onClose={onClose}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="absolute inset-0 bg-gray-900/50 transition-opacity dark:bg-black/40" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <DialogPanel className={`scrollbar-sm relative flex ${sizeClasses[size]} flex-col overflow-y-auto rounded-lg bg-white transition-opacity duration-300 dark:bg-dark-700`}>
                <DialogTitle
                  as="h3"
                  className="text-base flex items-center font-medium justify-between text-gray-600 dark:text-dark-400 bg-gray-100 dark:bg-dark-800 px-4 py-2"
                >
                    <span>{title}</span>
                    <Button
                        onClick={onClose}
                        variant="flat"
                        isIcon
                        className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
                        >
                        <XMarkIcon className="size-4.5 text-gray-400 dark:text-gray-400" />
                    </Button>
                </DialogTitle>
                <div className="p-4">
                    {children}
                </div>
                <div className="flex justify-end items-center gap-2 px-4 py-3">
                    <Button onClick={onClose}  className="">
                        Close
                    </Button>
                    <Button onClick={onSave} color="primary" className="">
                        {saveButtonLabel}
                    </Button>
                </div>
                
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  );
}
