export const name="chevron-up-fill";
export const id="dl_dbf1486413ce4771a8b3";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up-fill.svg?v=ebb161dbda2fb575adcd5bb972baaa43d77fd71e8436bd45a03a33ba8ba0fd6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
