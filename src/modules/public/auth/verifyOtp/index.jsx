import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyOtpSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Logo } from "@/assets/svgs";
import { AuthIllustration } from "../components";
import { useParams } from "react-router-dom";
import { OtpInput } from "@/components/OtpInput";

export const VerifyOtp = () => {
  const form = useForm({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(verifyOtpSchema),
  });

  const { sessionId } = useParams();
  console.log("Session ID from URL:", sessionId);

  const onSubmit = (data) => {
    console.log("OTP submitted:", data);
    console.log(form?.formState?.errors);

    // Handle OTP verification logic here
  };

  const onOTPChange = (value) => {
    form.clearErrors("otp");
    form.setValue("otp", value);
  };

  return (
    <main className="bg-beige-100 w-full h-dvh flex flex-col lg:flex-row overflow-hidden">
      {/* Top Banner (Smaller Screens) */}
      <div className="w-full lg:hidden bg-grey-900 py-6 px-10 rounded-b-[8px] flex items-center justify-center shrink-0">
        <Logo />
      </div>
      {/* Auth Illustration   */}
      <AuthIllustration />

      {/* Form Component  */}
      <div className="flex-[55%] flex items-center justify-center px-4 py-8 min-h-0 overflow-y-auto">
        <div className="rounded-[12px] bg-white p-8 max-w-140 flex flex-col gap-8 w-full my-auto">
          <div className="flex flex-col gap-2">
            <div className="text-3xl font-bold">Verify OTP</div>
            <p className="text-muted-foreground text-lg">
              Please enter the 6-digit code sent to your email or phone.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div>
              <OtpInput
                onChange={onOTPChange}
                error={!!form?.formState?.errors?.otp}
              />
            </div>
            <Button className="w-full mt-8" type="submit">
              Verify OTP
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
};
