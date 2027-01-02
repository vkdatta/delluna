export const name="widget-small-fill";
export const id="dl_1db7d5f23c885c3fb1e3";
export const url=new URL("../icons/mobile/apps/widget-small/widget-small-fill.svg?v=89fb0e7230fb9364b207b6c7d90e651bfe4f27a1bcd951605234794e509ea88e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
