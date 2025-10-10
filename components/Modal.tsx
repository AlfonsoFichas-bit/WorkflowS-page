import { useEffect, useRef, useState, FunctionComponent } from 'preact/compat';

interface ModalProps {
  show: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  closeable?: boolean;
  onClose: () => void;
  children?: preact.ComponentChildren;
}

const Modal: FunctionComponent<ModalProps> = ({
  show,
  maxWidth = '2xl',
  closeable = true,
  onClose,
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden';
      setShowContent(true);
      dialogRef.current?.showModal();
    } else {
      document.body.style.overflow = '';
      // Give a small delay to allow for exit transitions if any were implemented
      setTimeout(() => {
        dialogRef.current?.close();
        setShowContent(false);
      }, 200);
    }
  }, [show]);

  const close = () => {
    if (closeable) {
      onClose();
    }
  };

  const closeOnEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && show) {
      e.preventDefault();
      close();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = ''; // Ensure overflow is reset on unmount
    };
  }, [show, closeable, onClose]); // Re-run effect if these dependencies change

  const maxWidthClass = {
    'sm': 'sm:max-w-sm',
    'md': 'sm:max-w-md',
    'lg': 'sm:max-w-lg',
    'xl': 'sm:max-w-xl',
    '2xl': 'sm:max-w-2xl',
  }[maxWidth];

  return (
    <dialog
      ref={dialogRef}
      class="z-50 m-0 min-h-full min-w-full overflow-y-auto bg-transparent backdrop:bg-transparent"
    >
      <div class="fixed inset-0 overflow-y-auto px-4 py-6 sm:px-0 z-50" scroll-region>
        {/* Backdrop */}
        <div
          class={`fixed inset-0 transform transition-all ${
            show ? 'opacity-100 ease-out duration-300' : 'opacity-0 ease-in duration-200'
          }`}
          onClick={close}
        >
          <div class="absolute inset-0 bg-gray-500 opacity-75" />
        </div>

        {/* Modal Content */}
        <div
          class={`mb-6 bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:w-full sm:mx-auto
            ${maxWidthClass}
            ${
              show
                ? 'opacity-100 translate-y-0 sm:scale-100 ease-out duration-300'
                : 'opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95 ease-in duration-200'
            }
          `}
        >
          {showContent && children}
        </div>
      </div>
    </dialog>
  );
};

export default Modal;
