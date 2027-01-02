export const name="pi-fill";
export const id="dl_d4544f5aa7784fedb9f8";
export const url=new URL("../icons/math/operators/pi/pi-fill.svg?v=5921d9d565d02c959f07f01b3b8d7648c9d123fb3a117f55fae65eb5f1693fc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
