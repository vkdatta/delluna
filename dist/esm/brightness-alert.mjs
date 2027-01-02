export const name="brightness-alert";
export const id="dl_0efd0471e04fbf6e0d3d";
export const url=new URL("../icons/ui/status-alerts/brightness-alert/brightness-alert.svg?v=ab51043f5c4786d4de0ed0afeda3930e871d9efd4644ac0b2698336ad2267b34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
