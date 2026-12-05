import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";

export const OtpInput = ({ value, onChange, error = false }) => {
  return (
    <InputOTP
      autoFocus
      maxLength={6}
      className="w-full"
      onChange={onChange}
      value={value}
    >
      <InputOTPGroup className="flex gap-2 w-full text-2xl">
        {Array.from({ length: 6 }).map((_, index) => (
          <InputOTPSlot
            aria-invalid={error}
            index={index}
            key={index}
            className="flex-1 rounded-sm text-2xl flex items-center justify-center h-24 border border-grey-300  font-medium"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
};
