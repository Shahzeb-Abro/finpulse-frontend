import { changePassword } from "@/api/auth";
import { CustomFormGroup } from "@/components/customFormGroup";
import { IconClose } from "@/components/icons";
import { ToggleViewPassword } from "@/components/ToggleViewPassword";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { changePasswordSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export const ChangePasswordDialog = ({ customTrigger = null }) => {
  const [isCurrentPasswordVisible, setIsCurrentPasswordVisible] =
    useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmNewPasswordVisible, setIsConfirmNewPasswordVisible] =
    useState(false);

  const [open, setOpen] = useState(false);
  const form = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
  });

  const { mutate: changePasswordMutate, isPending: isChangingPassword } =
    useMutation({
      mutationFn: changePassword,
      onSuccess: (data) => {
        setOpen(false);
        toast.success("Password changed successfully!");
        form.reset();
      },
      onError: (error) => {
        toast.error(error?.message || "Failed to change password.");
      },
    });

  const onSubmit = (data) => {
    changePasswordMutate(data);
    console.log("Form submitted with data:", data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={customTrigger && "w-full"} asChild>
        {customTrigger ? customTrigger : <Button>Change Password</Button>}
      </DialogTrigger>
      <DialogContent className="px-5 py-6 lg:p-8 rounded-[12px] bg-white max-w-83.75 md:max-w-140! w-full! flex flex-col gap-5">
        <DialogHeader className="flex flex-col gap-5">
          <div className="flex items-start gap-4 justify-between">
            <DialogTitle className="text-lg lg:text-3xl font-bold">
              {"Change Password"}
            </DialogTitle>
            <DialogClose className="text-grey-500 hover:text-grey-900">
              <IconClose />
            </DialogClose>
          </div>

          <DialogDescription>
            {"Change your password to keep your account secure."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <Controller
            name="currentPassword"
            control={form.control}
            render={({ field }) => (
              <CustomFormGroup
                label="Current Password"
                name="currentPassword"
                error={form.formState.errors.currentPassword?.message}
              >
                <Input
                  {...field}
                  type={isCurrentPasswordVisible ? "text" : "password"}
                  placeholder="e.g. password123"
                  postComponent={
                    <ToggleViewPassword
                      isPasswordVisible={isCurrentPasswordVisible}
                      setIsPasswordVisible={setIsCurrentPasswordVisible}
                    />
                  }
                />
              </CustomFormGroup>
            )}
          />

          <Controller
            name="newPassword"
            control={form.control}
            render={({ field }) => (
              <CustomFormGroup
                label="New Password"
                name="newPassword"
                error={form.formState.errors.newPassword?.message}
              >
                <Input
                  {...field}
                  placeholder="e.g. newpassword123"
                  type={isNewPasswordVisible ? "text" : "password"}
                  postComponent={
                    <ToggleViewPassword
                      isPasswordVisible={isNewPasswordVisible}
                      setIsPasswordVisible={setIsNewPasswordVisible}
                    />
                  }
                />
              </CustomFormGroup>
            )}
          />

          <Controller
            name="confirmNewPassword"
            control={form.control}
            render={({ field }) => (
              <CustomFormGroup
                label="Confirm New Password"
                name="confirmNewPassword"
                error={form.formState.errors.confirmNewPassword?.message}
              >
                <Input
                  {...field}
                  placeholder="e.g. newpassword123"
                  type={isConfirmNewPasswordVisible ? "text" : "password"}
                  postComponent={
                    <ToggleViewPassword
                      isPasswordVisible={isConfirmNewPasswordVisible}
                      setIsPasswordVisible={setIsConfirmNewPasswordVisible}
                    />
                  }
                />
              </CustomFormGroup>
            )}
          />
        </form>

        <DialogFooter className=" pt-0 bg-transparent border-none">
          <Button
            className="w-full"
            onClick={form.handleSubmit(onSubmit)}
            isLoading={isChangingPassword}
            disabled={isChangingPassword}
          >
            Change Password
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
