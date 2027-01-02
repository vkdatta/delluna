export const name="chevron-down-light";
export const id="dl_946d2fd6e7e84fa69607";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down-light.svg?v=a4f55258a9232a0b99b9b9467defe55e24a5d2854254461dbebffdec205f20e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
