export const name="eye-slash-duotone";
export const id="dl_b02712b9b9844bc2bcee";
export const url=new URL("../icons/ui/visibility/eye-slash/eye-slash-duotone.svg?v=7f411a87d8cd961217d0a15ee31dba79bf00d5396585092ae0e0e919d317a534",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
