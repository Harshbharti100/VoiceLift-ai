import Card from "@/components/ui/Card";
import { Star } from "lucide-react";

interface Props {
  feedback: any;
}

export default function ReviewCard({
  feedback,
}: Props) {
  return (
    <Card className="p-6">

      <div className="flex justify-between">

        <div>

          <div className="flex items-center gap-1">

            {[1,2,3,4,5].map((i)=>(
              <Star
                key={i}
                size={16}
                className={
                  i<=feedback.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-slate-300"
                }
              />
            ))}

          </div>

          <p className="mt-4 text-slate-700">

            {feedback.feedback}

          </p>

        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            feedback.sentiment==="positive"
              ?"bg-emerald-100 text-emerald-700"
              :feedback.sentiment==="negative"
              ?"bg-red-100 text-red-700"
              :"bg-amber-100 text-amber-700"
          }`}
        >
          {feedback.sentiment}
        </span>

      </div>

      <div className="mt-6 flex justify-between text-sm text-slate-500">

        <span>

          {feedback.feedback_type==="voice"
            ?"Voice Feedback"
            :"Text Feedback"}

        </span>

        <span>

          {new Date(
            feedback.created_at
          ).toLocaleDateString()}

        </span>

      </div>

    </Card>
  );
}