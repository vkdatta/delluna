export const name="open_in_new_off-fill";
export const id="dl_b08488f400d39ff2b977";
export const url=new URL("../icons/arrows/expand-collapse/open_in_new_off/open_in_new_off-fill.svg?v=6fda5113773ccf4cf901b5568e80d81930b250391e9fec8bef34f254029cfdcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
