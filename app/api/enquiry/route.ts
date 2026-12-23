import { randomUUID } from "node:crypto";
import { fileCollection } from "@/lib/server/store";
import { fail, ok, parseBody, storageFailure } from "@/lib/server/http";
import { clientKey, rateLimit } from "@/lib/server/rateLimit";
import { enquirySchema, type EnquiryInput } from "@/lib/validation";

const enquiries = fileCollection<EnquiryInput & { id: string; createdAt: string }>("enquiries");

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "enquiry"), 5)) {
    return fail("Too many requests. Please wait a minute and try again.", 429);
  }
  const parsed = await parseBody(request, enquirySchema);
  if ("response" in parsed) return parsed.response;

  try {
    await enquiries.insert({ ...parsed.data, id: randomUUID(), createdAt: new Date().toISOString() });
  } catch (error) {
    return storageFailure(error);
  }
  return ok({ received: true }, 201);
}
