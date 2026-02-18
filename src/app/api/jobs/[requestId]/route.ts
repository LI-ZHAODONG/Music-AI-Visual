import { fal, PIKA_MODEL } from "@/lib/fal";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ requestId: string }> }
) {
  try {
    if (!process.env.FAL_KEY) {
      return Response.json(
        { error: "FAL_KEY is not configured." },
        { status: 500 }
      );
    }

    const { requestId } = await params;

    if (!requestId) {
      return Response.json({ error: "requestId is required." }, { status: 400 });
    }

    // Check job status (cast to string to handle all possible values)
    const statusResult = await fal.queue.status(PIKA_MODEL, {
      requestId,
      logs: false,
    });
    const jobStatus = statusResult.status as string;

    // Job completed — fetch the result
    if (jobStatus === "COMPLETED") {
      const result = await fal.queue.result(PIKA_MODEL, { requestId });
      const video = (result.data as { video: { url: string } }).video;
      return Response.json({ status: "COMPLETED", videoUrl: video.url });
    }

    // Job failed
    if (jobStatus === "FAILED") {
      return Response.json({ status: "FAILED" });
    }

    // Still pending (IN_QUEUE or IN_PROGRESS)
    return Response.json({ status: jobStatus });
  } catch (err) {
    console.error("[jobs] Error:", err);
    return Response.json(
      { error: "Failed to check job status." },
      { status: 500 }
    );
  }
}
