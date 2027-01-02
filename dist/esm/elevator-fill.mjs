export const name="elevator-fill";
export const id="dl_38027f17725e9b6a2b09";
export const url=new URL("../icons/smart-home/doors-windows-furniture/elevator/elevator-fill.svg?v=3331ab4d596ce542f2c5673550f884a2e1e9aff64ed7e636dc531e2d2c94b498",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
