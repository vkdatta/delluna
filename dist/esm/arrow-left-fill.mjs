export const name="arrow-left-fill";
export const id="dl_52c54e2fc5d94c85b264";
export const url=new URL("../icons/arrows/straight/arrow-left/arrow-left-fill.svg?v=cc845017409d1e731d3b7bffca192cc276074002c585e8930032a5858074b8f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
