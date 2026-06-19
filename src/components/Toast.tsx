import { AnimatePresence, motion } from "framer-motion";

export function SuccessModal({
  open,
  title,
  message,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: "rgba(15,23,42,0.55)", zIndex: 1080 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-4 p-4 p-md-5 text-center mx-3"
            style={{ maxWidth: 460 }}
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div
              className="mx-auto mb-3 d-grid"
              style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "rgba(244,162,97,0.15)", placeItems: "center",
              }}
            >
              <i className="bi bi-check2-circle" style={{ fontSize: "2.4rem", color: "var(--tep-accent)" }} />
            </div>
            <h4 className="fw-bold mb-2" style={{ color: "var(--tep-primary)" }}>{title}</h4>
            <p className="text-muted mb-4">{message}</p>
            <button onClick={onClose} className="tep-btn-primary">Done</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}