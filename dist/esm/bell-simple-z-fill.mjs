export const name="bell-simple-z-fill";
export const id="dl_71f69718c5e44adea562";
export const url=new URL("../icons/ui/status-alerts/bell-simple-z/bell-simple-z-fill.svg?v=2924c624d2e4d10ffa588355864befae8cdcdb86093528938190593054ef4a2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
