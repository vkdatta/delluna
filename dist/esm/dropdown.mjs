export const name="dropdown";
export const id="dl_bb9e253357d0d1b998e5";
export const url=new URL("../icons/ui/selection-controls/dropdown/dropdown.svg?v=83fd0530342cf74114473cda705b2b05e0353869adfe3947d2045f2a294e8a77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
