export const name="battery-warning-vertical-fill";
export const id="dl_ffcff4747b194809a06c";
export const url=new URL("../icons/mobile/battery/battery-warning-vertical/battery-warning-vertical-fill.svg?v=ca394887978f9a30fbc58cb46b3d0ea337149f90801d66611fb547eb02558376",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
