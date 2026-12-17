export const name="bell-simple-slash-duotone";
export const id="dl_d7af9e2f92f945638cc4";
export const url=new URL("../icons/ui/status-alerts/bell-simple-slash/bell-simple-slash-duotone.svg?v=1e6e0228ff6aeea9aaf57a26b04996da3e522f2a0ec7b6f20728288704a4e702",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
