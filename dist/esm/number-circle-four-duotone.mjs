export const name="number-circle-four-duotone";
export const id="dl_127a4c37deb64f40ad75";
export const url=new URL("../icons/math/numbers/number-circle-four/number-circle-four-duotone.svg?v=68e253f17417975d4d6951021c0754779bf7fb293f20202dddeb84b4a33f48c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
