export const name="priority";
export const id="dl_17defd51ffdd1aa4a9a9";
export const url=new URL("../icons/ui/status-alerts/priority/priority.svg?v=f19091e27ceed152d14131e0f3da9c62114a17cbc0a3033916ba041b537af0e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
