export const name="cursor-light";
export const id="dl_21f3e8384c964453a283";
export const url=new URL("../icons/ui/cursors-pointers/cursor/cursor-light.svg?v=317c33bf9998ad6548204412fc20e43cea30c56afa363f4aa4abad0ed362b9d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
