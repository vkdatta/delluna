export const name="exclamation-mark";
export const id="dl_2866a7c003854f0e8f75";
export const url=new URL("../icons/ui/status-alerts/exclamation-mark/exclamation-mark.svg?v=cf71cf4605b70245a4d203979e0f83085ac83826dc7b4901672383a1dcebdb14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
