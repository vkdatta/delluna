export const name="text-subscript";
export const id="dl_2da5bccbb8a24dbd76af";
export const url=new URL("../icons/text-editing/headings-fonts/text-subscript/text-subscript.svg?v=da6ecb7b8004896c83096cf3c0b26855830e8b12e1eb83560f8f3f927066eea2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
