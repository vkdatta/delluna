export const name="list-minus";
export const id="dl_06c6806e1353495bbbc5";
export const url=new URL("../icons/text-editing/lists/list-minus/list-minus.svg?v=9e59626a2796d3a2cb45d678f0bc8dce0645d91649ebbbb36977f782fb996182",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
