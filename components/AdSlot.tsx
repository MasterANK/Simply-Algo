/**
 * AdSlot renders a placeholder box in dev, and an AdSense unit in production
 * once you've added your publisher ID. See README.md "Enabling ads" section.
 *
 * To go live:
 * 1. Get approved for Google AdSense (needs real content + traffic first).
 * 2. Add NEXT_PUBLIC_ADSENSE_CLIENT to your Vercel env vars (format: ca-pub-XXXXXXXXXXXXXXXX).
 * 3. Add your ad slot IDs below, or pass one via the `slot` prop.
 * 4. Uncomment the <ins> block and remove the placeholder div.
 */
export function AdSlot({
  label = "ad",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  if (!client) {
    // show placeholder in dev enviroement
    if(process.env.NODE_ENV !== "development"){
      return null;
    }
    // Placeholder shown until AdSense is configured — keeps layout stable
    // so real ads don't cause layout shift later.
    return (
      <div
        className={`border border-dashed border-slate/40 bg-paper flex items-center justify-center text-slate schematic-label ${className}`}
        style={{ minHeight: 90 }}
      >
        {label} slot — configure NEXT_PUBLIC_ADSENSE_CLIENT
      </div>
    );
  }

  return (
    <ins
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={client}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
