import { handleInquiry } from "@juanjo/backend/inquiry-handler";

/** Reservation inquiry endpoint; the logic lives in backend/inquiry-handler.ts. */
export async function POST(request: Request) {
  return handleInquiry(request);
}
