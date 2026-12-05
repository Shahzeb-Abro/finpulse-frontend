import { logout } from "@/api/auth";
import { useMutation } from "@tanstack/react-query";

export const AccountSettings = () => {
  const { mutate: logoutMutation, isPending: isLogoutLoading } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      window.location.href = "/login";
    },
    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });

  const handleLogout = () => {
    logoutMutation();
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      <h3 className="text-2xl font-semibold">Account</h3>

      <div className="flex flex-col gap-4 p-2 rounded-lg bg-white border">
        <div>
          <button
            onClick={handleLogout}
            className={`text-xl p-4 rounded-md hover:bg-red-600/5 w-full text-start cursor-pointer font-medium ${isLogoutLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
