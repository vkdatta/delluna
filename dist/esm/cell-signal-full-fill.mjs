export const name="cell-signal-full-fill";
export const id="dl_d22de4d50b6143e1873c";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-full/cell-signal-full-fill.svg?v=357f074767f8b75a99464eeb419c28f0d4e6097a63e558f0f93da17eacd73434",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
