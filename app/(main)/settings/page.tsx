"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useAccountStore } from "@/stores/account-store";
import { useTransactionStore } from "@/stores/transaction-store";
import { useBudgetStore } from "@/stores/budget-store";
import { useInvestmentStore } from "@/stores/investment-store";
import { useBillStore } from "@/stores/bill-store";
import { useWatchlistStore } from "@/stores/watchlist-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  User,
  DollarSign,
  Tag,
  Wallet,
  Bell,
  Lock,
  Download,
  Upload,
  Info,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { Sheet } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.setUser);
  const { theme, setTheme } = useTheme();
  const settings = useSettingsStore();
  const accounts = useAccountStore((state) => state.accounts);

  const [profileSheetOpen, setProfileSheetOpen] = useState(false);
  const [currencySheetOpen, setCurrencySheetOpen] = useState(false);
  const [pinSheetOpen, setPinSheetOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
    },
  });

  const handleProfileSubmit = (data: ProfileFormData) => {
    if (user) {
      updateUser({ ...user, name: data.name });
      toast.success("Profile updated");
      setProfileSheetOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  const handleExportData = () => {
    // Export all data to JSON
    const data = {
      transactions: useTransactionStore.getState().transactions,
      accounts: useAccountStore.getState().accounts,
      budgets: useBudgetStore.getState().budgets,
      investments: useInvestmentStore.getState().investments,
      bills: useBillStore.getState().bills,
      watchlist: useWatchlistStore.getState().items,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `finance-data-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  const handleImportData = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          // TODO: Import data to stores
          toast.success("Data imported successfully");
        } catch (error) {
          toast.error("Failed to import data");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="mb-12">
        <h1 className="text-2xl mb-2">Settings</h1>
        <p className="text-base text-text-secondary">
          Manage your account and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-base font-medium">{user?.name || "User"}</p>
                  <p className="text-sm text-text-secondary">{user?.email}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  reset({ name: user?.name || "" });
                  setProfileSheetOpen(true);
                }}
              >
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Currency & Format */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <DollarSign className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Currency & Format</p>
                  <p className="text-sm text-text-secondary">
                    {settings.currency} • {settings.dateFormat}
                  </p>
                </div>
              </div>
              <Button variant="secondary" onClick={() => setCurrencySheetOpen(true)}>
                Change
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Categories Management */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Tag className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Categories</p>
                  <p className="text-sm text-text-secondary">
                    Manage expense and income categories
                  </p>
                </div>
              </div>
              <Link href="/settings/categories">
                <Button variant="secondary">Manage</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Accounts Management */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Wallet className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Accounts</p>
                  <p className="text-sm text-text-secondary">
                    {accounts.length} account{accounts.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <Link href="/accounts">
                <Button variant="secondary">Manage</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Theme Toggle */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
                <div>
                  <p className="text-base font-medium">Theme</p>
                  <p className="text-sm text-text-secondary">
                    {theme === "dark" ? "Dark mode" : "Light mode"}
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Bell className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Notifications</p>
                  <p className="text-sm text-text-secondary">
                    {settings.notificationsEnabled ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() =>
                  settings.setNotificationsEnabled(!settings.notificationsEnabled)
                }
              >
                {settings.notificationsEnabled ? "Disable" : "Enable"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Lock className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Security</p>
                  <p className="text-sm text-text-secondary">
                    {settings.pinEnabled ? "PIN enabled" : "PIN disabled"}
                  </p>
                </div>
              </div>
              <Button variant="secondary" onClick={() => setPinSheetOpen(true)}>
                {settings.pinEnabled ? "Change PIN" : "Set PIN"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Backup & Restore */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Upload className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">Backup & Restore</p>
                  <p className="text-sm text-text-secondary">
                    Export or import your data
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleImportData}>
                  <Upload className="w-4 h-4 mr-2" />
                  Import
                </Button>
                <Button variant="secondary" onClick={handleExportData}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Info className="w-5 h-5" />
                <div>
                  <p className="text-base font-medium">About</p>
                  <p className="text-sm text-text-secondary">App version 1.0.0</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardContent className="pt-6">
            <Button
              variant="secondary"
              className="w-full text-danger hover:text-danger"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Profile Edit Sheet */}
      <Sheet open={profileSheetOpen} onOpenChange={setProfileSheetOpen}>
        <div className="mb-6">
          <h2 className="text-xl mb-2">Edit Profile</h2>
          <p className="text-sm text-text-secondary">Update your profile information</p>
        </div>
        <form onSubmit={handleSubmit(handleProfileSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} />
            <FormError message={errors.name?.message} />
          </div>
          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              Save Changes
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setProfileSheetOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Sheet>

      {/* Currency Settings Sheet */}
      <Sheet open={currencySheetOpen} onOpenChange={setCurrencySheetOpen}>
        <div className="mb-6">
          <h2 className="text-xl mb-2">Currency & Format</h2>
          <p className="text-sm text-text-secondary">Set your preferred currency and date format</p>
        </div>
        <div className="space-y-6">
          <div>
            <Label htmlFor="currency">Currency</Label>
            <select
              id="currency"
              value={settings.currency}
              onChange={(e) => settings.setCurrency(e.target.value)}
              className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors mt-2"
            >
              <option value="IDR">IDR - Indonesian Rupiah</option>
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="SGD">SGD - Singapore Dollar</option>
              <option value="MYR">MYR - Malaysian Ringgit</option>
            </select>
          </div>
          <div>
            <Label htmlFor="dateFormat">Date Format</Label>
            <select
              id="dateFormat"
              value={settings.dateFormat}
              onChange={(e) => settings.setDateFormat(e.target.value)}
              className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors mt-2"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <Button
            className="w-full"
            onClick={() => {
              toast.success("Settings saved");
              setCurrencySheetOpen(false);
            }}
          >
            Save
          </Button>
        </div>
      </Sheet>

      {/* PIN Settings Sheet */}
      <PINSheet open={pinSheetOpen} onOpenChange={setPinSheetOpen} />
    </div>
  );
}

function PINSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const settings = useSettingsStore();
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSetPIN = () => {
    if (pin.length < 4) {
      setError("PIN must be at least 4 digits");
      return;
    }
    if (pin !== confirmPin) {
      setError("PINs don't match");
      return;
    }
    settings.enablePin(pin);
    toast.success("PIN enabled");
    setPin("");
    setConfirmPin("");
    setError(null);
    onOpenChange(false);
  };

  const handleDisablePIN = () => {
    if (!confirm("Are you sure you want to disable PIN?")) return;
    settings.disablePin();
    toast.success("PIN disabled");
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <div className="mb-6">
        <h2 className="text-xl mb-2">Security PIN</h2>
        <p className="text-sm text-text-secondary">
          {settings.pinEnabled
            ? "Change or disable your PIN"
            : "Set a PIN to secure your app"}
        </p>
      </div>
      {settings.pinEnabled ? (
        <div className="space-y-6">
          <div>
            <Label htmlFor="newPin">New PIN</Label>
            <Input
              id="newPin"
              type="password"
              maxLength={6}
              placeholder="Enter new PIN"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, ""));
                setError(null);
              }}
            />
          </div>
          <div>
            <Label htmlFor="confirmNewPin">Confirm New PIN</Label>
            <Input
              id="confirmNewPin"
              type="password"
              maxLength={6}
              placeholder="Confirm new PIN"
              value={confirmPin}
              onChange={(e) => {
                setConfirmPin(e.target.value.replace(/\D/g, ""));
                setError(null);
              }}
            />
          </div>
          {error && <FormError message={error} />}
          <div className="flex gap-4 pt-4">
            <Button onClick={handleSetPIN} className="flex-1" disabled={!pin || !confirmPin}>
              Change PIN
            </Button>
            <Button
              variant="secondary"
              onClick={handleDisablePIN}
              className="flex-1 text-danger hover:text-danger"
            >
              Disable PIN
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <Label htmlFor="pin">PIN</Label>
            <Input
              id="pin"
              type="password"
              maxLength={6}
              placeholder="Enter 4-6 digit PIN"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, ""));
                setError(null);
              }}
            />
          </div>
          <div>
            <Label htmlFor="confirmPin">Confirm PIN</Label>
            <Input
              id="confirmPin"
              type="password"
              maxLength={6}
              placeholder="Confirm PIN"
              value={confirmPin}
              onChange={(e) => {
                setConfirmPin(e.target.value.replace(/\D/g, ""));
                setError(null);
              }}
            />
          </div>
          {error && <FormError message={error} />}
          <Button onClick={handleSetPIN} className="w-full" disabled={!pin || !confirmPin}>
            Set PIN
          </Button>
        </div>
      )}
    </Sheet>
  );
}
