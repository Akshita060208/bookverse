import { Toaster as SoonerToaster, toast } from "sooner";

const Toaster = () => {
  return (
    <SoonerToaster
      position="top-right"
      richColors
      closeButton
    />
  );
};

export { Toaster, toast };

