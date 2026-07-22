import QRCode from "qrcode";

export async function generateQRCode(
  text: string,
  businessName?: string
) {
  try {
    // Generate QR code
    const qrDataUrl = await QRCode.toDataURL(text, {
      width: 700,
      margin: 2,
      color: {
        dark: "#111827",
        light: "#FFFFFF",
      },
    });

    // Create canvas
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return qrDataUrl;

    canvas.width = 800;
    canvas.height = 980;

    // Background
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Title
    ctx.fillStyle = "#111827";
    ctx.font = "bold 42px Arial";
    ctx.textAlign = "center";
    ctx.fillText("VoiceLift AI", canvas.width / 2, 70);

    // Subtitle
    ctx.fillStyle = "#6B7280";
    ctx.font = "24px Arial";
    ctx.fillText(
      "Customer Feedback",
      canvas.width / 2,
      110
    );

    // QR Image
    const img = new Image();

    await new Promise<void>((resolve) => {
      img.onload = () => {
        ctx.drawImage(img, 100, 150, 600, 600);

        // Business Name
        if (businessName) {
          ctx.fillStyle = "#111827";
          ctx.font = "bold 34px Arial";
          ctx.fillText(
            businessName,
            canvas.width / 2,
            810
          );
        }

        // Bottom text
        ctx.fillStyle = "#6B7280";
        ctx.font = "22px Arial";
        ctx.fillText(
          "Scan to Share Your Feedback",
          canvas.width / 2,
          860
        );

        resolve();
      };

      img.src = qrDataUrl;
    });

    return canvas.toDataURL("image/png");
  } catch (error) {
    console.error(error);
    return "";
  }
}