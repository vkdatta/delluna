export const name="markdown-logo-duotone";
export const id="dl_1cdbd3e4cdfc448babd3";
export const url=new URL("../icons/brands/logos/markdown-logo/markdown-logo-duotone.svg?v=7d785bfe9ab2a7ef71a2c1b95e272897e7139edfcbc5501a017be32c865bcccd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
