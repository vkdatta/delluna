export const name="nest-tag-fill";
export const id="dl_22f42331ffc5cbf0ef68";
export const url=new URL("../icons/smart-home/nest-devices/nest-tag/nest-tag-fill.svg?v=d0ca7f27abfa4469c9a69cce55224e5658540ea8c02a500652b1e3752133e1c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
