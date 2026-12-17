export const name="uppercase";
export const id="dl_e6709b38f36451af6b79";
export const url=new URL("../icons/text-editing/headings-fonts/uppercase/uppercase.svg?v=2ff615b298f41de1dc38bf1120afd4322716270da1caa62d8e31acf3948d78df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
