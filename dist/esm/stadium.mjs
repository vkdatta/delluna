export const name="stadium";
export const id="dl_38139fce42f8e559d121";
export const url=new URL("../icons/maps-places/buildings/stadium/stadium.svg?v=015aaa81db4a2f3eeb616f0c5192137a51c87e1f2641f1affa611e349f077d82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
