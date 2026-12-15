export const APP_URL = typeof window !== "undefined" ? window.location.origin + "/" : "";

export async function shareText(text: string, title = "My Lobola"): Promise<"shared" | "copied" | "failed"> {
  const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
  if (nav.share) {
    try {
      await nav.share({ title, text });
      return "shared";
    } catch (e) {
      if ((e as DOMException)?.name === "AbortError") return "failed";
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}

export function whatsappLink(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function shareApp() {
  return shareText(
    `Getting ready for lobola? My Lobola gives a fair starting estimate in cattle and rand, and Uncle Wisdom answers your questions. ${APP_URL}`
  );
}
