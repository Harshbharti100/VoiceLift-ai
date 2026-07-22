import Card from "@/components/ui/Card";

export default function DangerZone() {
  return (
    <Card className="border-red-200 p-8">

      <h2 className="text-2xl font-bold text-red-600">

        Danger Zone

      </h2>

      <p className="mt-2 text-slate-500">

        Permanently delete your VoiceLift AI account and all associated business data.

      </p>

      <button
        type="button"
        className="mt-6 rounded-xl bg-red-600 px-6 py-3 text-white"
      >
        Delete Account
      </button>

    </Card>
  );
}