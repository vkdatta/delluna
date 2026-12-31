export const name="elevator-fill";
export const id="dl_38027f17725e9b6a2b09";
export const url=new URL("../icons/smart-home/doors-windows-furniture/elevator/elevator-fill.svg?v=a4505f4def8c96453cc414fb3af8f82d2d30ceebf93b748a0775c1f2f2d5745b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
