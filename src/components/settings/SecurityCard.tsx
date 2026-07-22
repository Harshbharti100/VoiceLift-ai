import Card from "@/components/ui/Card";

export default function SecurityCard() {
  return (
    <Card className="p-8">

      <h2 className="text-2xl font-bold">

        Security

      </h2>

      <p className="text-slate-500 mt-2">

        Manage your account security.

      </p>

      <button
        type="button"
        className="mt-8 rounded-xl border px-6 py-3"
      >
        Change Password
      </button>

    </Card>
  );
}