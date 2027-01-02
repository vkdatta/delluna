export const name="list-bullets-duotone";
export const id="dl_5ff1846fd65e405e8818";
export const url=new URL("../icons/text-editing/lists/list-bullets/list-bullets-duotone.svg?v=1f4c9a2353c05b2d3314959b2d7604c0a20c77e8bc3e35f8ed28fdb2217518b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
