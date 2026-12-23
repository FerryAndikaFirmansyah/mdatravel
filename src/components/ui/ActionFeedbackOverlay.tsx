import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function AnimatedStatusIcon({
  status,
  size = "lg",
}: {
  status: "success" | "error";
  size?: "sm" | "md" | "lg";
}) {
  const isSuccess = status === "success";

  const dimensions =
    size === "sm"
      ? "h-10 w-10"
      : size === "md"
      ? "h-14 w-14"
      : "h-20 w-20";

  const svgSize =
    size === "sm" ? 20 : size === "md" ? 28 : 42;

  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0 }}
      animate={
        isSuccess
          ? { scale: [0.4, 1.12, 1], opacity: 1 }
          : {
              scale: [0.4, 1.1, 1],
              opacity: 1,
              x: [0, -6, 6, -4, 4, 0],
            }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`relative flex shrink-0 items-center justify-center rounded-full ${dimensions} ${
        isSuccess
          ? "bg-emerald-500/15 text-emerald-600 ring-2 ring-emerald-500/40"
          : "bg-red-500/15 text-red-600 ring-2 ring-red-500/40"
      }`}
    >
      {/* Expanding pulse ring */}
      <motion.span
        initial={{ scale: 0.8, opacity: 0.7 }}
        animate={{ scale: 1.55, opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className={`absolute inset-0 rounded-full ${
          isSuccess ? "bg-emerald-500/30" : "bg-red-500/30"
        }`}
      />

      {/* Inner solid circle */}
      <div
        className={`flex h-[78%] w-[78%] items-center justify-center rounded-full shadow-md ${
          isSuccess
            ? "bg-gradient-to-br from-emerald-500 to-green-600 text-white"
            : "bg-gradient-to-br from-red-500 to-rose-600 text-white"
        }`}
      >
        {isSuccess ? (
          <svg
            width={svgSize}
            height={svgSize}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
            />
          </svg>
        ) : (
          <svg
            width={svgSize}
            height={svgSize}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M18 6L6 18"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.22, delay: 0.12, ease: "easeOut" }}
            />
            <motion.path
              d="M6 6l12 12"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.22, delay: 0.26, ease: "easeOut" }}
            />
          </svg>
        )}
      </div>
    </motion.div>
  );
}

export function ActionFeedbackOverlay() {
  const { toasts } = useToast();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const latestToast = toasts[0];

  useEffect(() => {
    if (!latestToast || latestToast.open === false) return;
    if (latestToast.id === activeId) return;

    setActiveId(latestToast.id);
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1900);

    return () => clearTimeout(timer);
  }, [latestToast, activeId]);

  const isError =
    latestToast?.variant === "destructive" ||
    String(latestToast?.title || "")
      .toLowerCase()
      .match(/gagal|ditolak|error|tidak cocok|pendek|diperlukan/);

  return (
    <AnimatePresence>
      {visible && latestToast && (
        <motion.div
          key={latestToast.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.78, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.88, y: -12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={`flex w-full max-w-sm flex-col items-center rounded-3xl border bg-[#F2EFEA]/95 p-7 text-center shadow-2xl backdrop-blur-xl ${
              isError
                ? "border-red-400/60"
                : "border-emerald-500/50"
            }`}
          >
            <AnimatedStatusIcon
              status={isError ? "error" : "success"}
              size="lg"
            />

            {latestToast.title && (
              <h3
                className={`mt-4 font-display text-xl font-bold ${
                  isError ? "text-red-700" : "text-[#294236]"
                }`}
              >
                {latestToast.title}
              </h3>
            )}

            {latestToast.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-[#294236]/80">
                {latestToast.description}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
