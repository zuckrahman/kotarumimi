const UTM_SOURCE = "create-next-app";
const UTM_CAMPAIGN = "create-next-app";
const DEFAULT_UTM_MEDIUM = "appdir-template";

export function withUtm(url: string, medium: string = DEFAULT_UTM_MEDIUM) {
  const target = new URL(url);
  target.searchParams.set("utm_source", UTM_SOURCE);
  target.searchParams.set("utm_medium", medium);
  target.searchParams.set("utm_campaign", UTM_CAMPAIGN);
  return target.toString();
}
