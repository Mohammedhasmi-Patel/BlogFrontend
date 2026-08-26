import { toast as sonnerToast, ExternalToast } from "sonner";

export const appToast = {
  success: (message: string, options?: ExternalToast) => {
    return sonnerToast.success(message, options);
  },

  error: (message: string, options?: ExternalToast) => {
    return sonnerToast.error(message, options);
  },

  warning: (message: string, options?: ExternalToast) => {
    return sonnerToast.warning(message, options);
  },

  info: (message: string, options?: ExternalToast) => {
    return sonnerToast.info(message, options);
  },

  loading: (message: string, options?: ExternalToast) => {
    return sonnerToast.loading(message, options);
  },

  dismiss: (toastId?: string | number) => {
    sonnerToast.dismiss(toastId);
  },
};

export const toast = appToast;
export default appToast;
