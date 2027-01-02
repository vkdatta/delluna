export const name="margin-fill";
export const id="dl_7cbd697fda69359d8f98";
export const url=new URL("../icons/ui/layout-panels/margin/margin-fill.svg?v=000387e3fb52cb6f12508da8dc02bc37d4a0cc972e39a51aa05d0a91a782078b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
