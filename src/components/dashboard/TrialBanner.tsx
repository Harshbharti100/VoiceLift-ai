interface Props {
  daysRemaining: number;
}

export default function TrialBanner({
  daysRemaining,
}: Props) {
  if (daysRemaining > 14)
    return null;

  return (
    <div className="bg-yellow-100 border border-yellow-300 rounded-2xl p-4">

      <h3 className="font-semibold">
        Trial Ending Soon
      </h3>

      <p className="mt-2">
        {daysRemaining}
        {" "}
        days remaining.
      </p>

    </div>
  );
}