export const name="enter";
export const id="dl_3105691065ff9395cab3";
export const url=new URL("../icons/ui/actions/enter/enter.svg?v=8c6b23b9c61dcbce75187d78e415a64ab62b376367eccba1b38281b308918cab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
