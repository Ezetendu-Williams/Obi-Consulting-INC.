import { toast, ToastPosition } from "react-toastify";

type TStatus = "error" | "success" | "warning" | "info";
type TPosition = ToastPosition;

export default function openNotification(
  status: TStatus,
  message: string,
  duration?: number,
  position?: TPosition
) {
  if (status === "success") {
    toast.success(message, {
      position: position || "top-center",
      autoClose: duration || 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  } else if (status === "error") {
    toast.error(message, {
      position: position || "top-center",
      autoClose: duration || 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  } else if (status === "warning") {
    toast.warn(message, {
      position: position || "top-center",
      autoClose: duration || 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  } else {
    toast.info(message, {
      position: position || "top-center",
      autoClose: duration || 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  }
}
