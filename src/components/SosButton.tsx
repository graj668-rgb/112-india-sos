import { useNavigate } from 'react-router-dom';
import { useSos } from '../context/SosContext';

export function SosButton() {
  const navigate = useNavigate();
  const { triggerSos } = useSos();

  const handlePress = () => {
    const result = triggerSos();
    if (result === 'failed') {
      navigate('/failed');
    } else if (result === 'received') {
      navigate('/received');
    } else {
      navigate('/sending');
    }
  };

  return (
    <button
      type="button"
      onClick={handlePress}
      className="w-[220px] h-[220px] rounded-full bg-error text-on-error flex flex-col items-center justify-center gap-gutter-xs text-center px-gutter-md transition-colors duration-state-change ease-state-change hover:opacity-95 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      aria-label="112 SOS. Tap for silent SOS."
    >
      <span className="font-display text-display-lg-mobile text-on-error">112 SOS</span>
      <span className="font-headline text-[18px] leading-6 font-semibold text-on-error">
        Tap for silent SOS
      </span>
      <span lang="hi" className="font-body text-label-sm text-on-error">
        साइलेंट SOS के लिए दबाएं
      </span>
    </button>
  );
}
