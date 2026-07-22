export function getDaysRemaining(
  endDate: string
) {
  const end =
    new Date(endDate);

  const now =
    new Date();

  const diff =
    end.getTime() -
    now.getTime();

  return Math.max(
    0,
    Math.ceil(
      diff /
        (1000 *
          60 *
          60 *
          24)
    )
  );
}