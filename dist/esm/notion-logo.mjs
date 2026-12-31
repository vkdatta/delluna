export const name="notion-logo";
export const id="dl_56845ab692944d56b30a";
export const url=new URL("../icons/brands/logos/notion-logo/notion-logo.svg?v=08d147929c2c791eaf4ab5f94e8d445fadfde2100161477042a1c2d81647c231",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
