import type { Lead, Platform, Stage } from "./models";

export function previewLeads(): Lead[] {
  const people: [string, string, string, Platform, Stage, number, number][] = [
    ["Olivia Rhye", "olivia.rhye", "Bloom Studio", "instagram", "qualified", 4800, 0],
    ["Phoenix Baker", "phoenixcreates", "Good Company", "tiktok", "new", 2500, 1],
    ["Lana Steiner", "lanasteiner", "Sunday Goods", "instagram", "proposal", 7200, 1],
    ["Demi Wilkinson", "demi.w", "Forma Collective", "tiktok", "contacted", 3200, 2],
    ["Drew Cano", "drewcano", "Offscreen", "instagram", "won", 5600, 3],
    ["Natali Craig", "natali.c", "Slow Living Co.", "instagram", "new", 1800, 4],
    ["Orlando Diggs", "orlandodiggs", "Daylight", "tiktok", "qualified", 4200, 4],
    ["Andi Lane", "andi.lane", "The Everyday", "manual", "contacted", 2400, 5],
    ["Kate Morrison", "katemorrison", "Fieldwork", "instagram", "won", 6500, 6],
    ["Avery Cole", "averymakes", "Soft Space", "tiktok", "new", 1600, 7],
    ["Maya Chen", "mayachen", "Studio North", "instagram", "proposal", 8500, 8],
    ["Noah Reed", "noah.reed", "Common Ground", "tiktok", "qualified", 3400, 9],
    ["Isla Park", "isla.park", "Wildflower", "instagram", "contacted", 2800, 10],
    ["Jules Martin", "julesmartin", "Open House", "manual", "won", 4500, 12],
    ["Leo Quinn", "leoquinn", "Kinfolk Coffee", "tiktok", "lost", 2100, 14],
    ["Sofia Ellis", "sofia.ellis", "Aura Skincare", "instagram", "qualified", 6200, 16],
    ["Theo Brooks", "theobrooks", "New Chapter", "tiktok", "proposal", 3800, 18],
    ["Nora James", "norajames", "Good Things", "instagram", "won", 3200, 20],
    ["Eli Morgan", "eli.morgan", "Parallel", "manual", "lost", 1400, 23],
    ["Mila Ross", "milaross", "Olive & Oak", "instagram", "won", 5800, 25],
    ["Arlo West", "arlowest", "Westward", "tiktok", "contacted", 2900, 28],
    ["Ivy Hayes", "ivyhayes", "Little Rituals", "instagram", "won", 3600, 35],
    ["Finn Lewis", "finnlewis", "Matter Studio", "tiktok", "qualified", 4400, 38],
    ["Ada Scott", "adascott", "Evergreen", "instagram", "lost", 1900, 42]
  ];
  const now = new Date();
  return people.map(([name, handle, company, platform, stage, value, days], index) => {
    const created = new Date(now);
    created.setDate(created.getDate() - days);
    const followup = new Date(now);
    followup.setDate(followup.getDate() + (index % 5) - 1);
    return {
      id: `preview-${index}`, owner_id: "preview", organization_id: "preview", name, handle, company, platform, stage, value, currency: "USD",
      email: `${handle.replaceAll(".", "")}@example.com`, phone: "",
      notes: index === 0 ? "Interested in our monthly growth package. Send a tailored proposal after the discovery call." : "",
      next_follow_up: stage === "won" || stage === "lost" ? null : followup.toLocaleDateString("en-CA"),
      external_id: null, created_at: created.toISOString(), updated_at: created.toISOString()
    };
  });
}
