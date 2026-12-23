import "server-only";

export const isWeb3FormsConfigured = () => Boolean(process.env.WEB3FORMS_ACCESS_KEY?.trim());

export async function sendViaWeb3Forms(fields: Record<string, string | boolean | undefined>) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return { ok: false as const, error: "Email delivery is not configured." };

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "Vizha Studio Website",
        ...fields,
      }),
    });
    const body = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (response.ok && body?.success) return { ok: true as const };
    return {
      ok: false as const,
      error: body?.message || "We couldn't deliver your message right now. Please try again or reach us on WhatsApp.",
    };
  } catch {
    return {
      ok: false as const,
      error: "We couldn't reach the mail service right now. Please try again or reach us on WhatsApp.",
    };
  }
}
