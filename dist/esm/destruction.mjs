export const name="destruction";
export const id="dl_85c353abf302bce4a385";
export const url=new URL("../icons/nature/hazards-disasters/destruction/destruction.svg?v=83e64c4512de8c91b54e596f045a932e3869e49ec3671b0b8570f53190a80a12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
