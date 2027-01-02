export const name="format-image-right";
export const id="dl_06b36819ddaf3e890067";
export const url=new URL("../icons/text-editing/formatting/format-image-right/format-image-right.svg?v=b24c405616f34dfed67905697f2f5164b2147532f1028d48f33e91ae5a892f39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
