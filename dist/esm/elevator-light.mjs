export const name="elevator-light";
export const id="dl_854a3e3c2c30439ca3db";
export const url=new URL("../icons/smart-home/doors-windows-furniture/elevator/elevator-light.svg?v=dc4b6aa6f4789004da57b36b90c4ade05d514d117929aef47bcfe0d5eb9e95dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
