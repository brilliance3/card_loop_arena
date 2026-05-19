import Button from "../common/Button";

interface EndTurnButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function EndTurnButton({ onClick, disabled }: EndTurnButtonProps) {
  return (
    <div className="px-4 pb-4">
      <Button
        variant="primary"
        fullWidth
        onClick={onClick}
        disabled={disabled}
        className="text-lg py-4"
      >
        End Turn
      </Button>
    </div>
  );
}
