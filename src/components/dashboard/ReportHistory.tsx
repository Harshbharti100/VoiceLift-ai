interface Props {
  reports: any[];
}

export default function ReportHistory({
  reports,
}: Props) {
  return (
    <div className="space-y-6 mt-8">

      {reports.map((report) => (
        <div
          key={report.id}
          className="bg-white rounded-2xl p-6"
        >
          <div className="text-sm text-gray-500 mb-3">
            {new Date(
              report.created_at
            ).toLocaleString()}
          </div>

          <div className="whitespace-pre-wrap">
            {report.report_text}
          </div>
        </div>
      ))}
    </div>
  );
}