import { NotificationType } from "@/types/notification";

export async function sendNotification(
  type: NotificationType,
  payload: any
) {
  console.log(
    `Notification: ${type}`,
    payload
  );

  /*
    Later this function will:

    1. Generate email

    2. Call Resend API

    3. Save notification log

    4. Retry on failure

  */
}