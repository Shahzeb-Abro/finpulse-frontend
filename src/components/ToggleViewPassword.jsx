import { IconEyeClosed, IconEyeOpen } from "./icons";

export const ToggleViewPassword = ({
  isPasswordVisible,
  setIsPasswordVisible,
}) => {
  return (
    <div onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
      {isPasswordVisible ? (
        <span className="text-foreground">
          <IconEyeClosed />
        </span>
      ) : (
        <span className="text-foreground">
          <IconEyeOpen />
        </span>
      )}
    </div>
  );
};
