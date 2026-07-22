export default function TrialExpiredPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="max-w-xl text-center">

        <h1 className="text-5xl font-bold">
          Trial Expired
        </h1>

        <p className="mt-6 text-gray-600">
          Your free trial has ended.
        </p>

        <p className="mt-3">
          Contact us to continue using
          VoiceLift AI.
        </p>

        <div className="mt-8">

          <a
            href="mailto:support@voiceliftai.com"
            className="bg-black text-white px-6 py-3 rounded-xl"
          >
            Contact Support
          </a>

        </div>

      </div>

    </div>
  );
}