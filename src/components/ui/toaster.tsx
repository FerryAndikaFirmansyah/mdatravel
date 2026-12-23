
import { useToast } from "@/hooks/use-toast";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";
import { AnimatedStatusIcon } from "@/components/ui/ActionFeedbackOverlay";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider duration={1500}>
      {toasts.map(function ({
        id,
        title,
        description,
        action,
        variant,
        ...props
      }) {
        const isError =
          variant === "destructive" ||
          /gagal|ditolak|error|tidak cocok|pendek|diperlukan/i.test(
            String(title || "")
          );

        return (
          <Toast
            key={id}
            variant={variant}
            {...props}
            duration={1500}
          >
            <div className="flex items-center gap-3.5">
              <AnimatedStatusIcon
                status={isError ? "error" : "success"}
                size="sm"
              />

              <div className="grid gap-0.5">
                {title && <ToastTitle>{title}</ToastTitle>}

                {description && (
                  <ToastDescription>
                    {description}
                  </ToastDescription>
                )}
              </div>
            </div>

            {action}
            <ToastClose />
          </Toast>
        );
      })}

      <ToastViewport />
    </ToastProvider>
  );
}
