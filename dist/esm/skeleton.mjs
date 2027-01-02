export const name="skeleton";
export const id="dl_9a3e51448b7fe3de68f8";
export const url=new URL("../icons/people/body-demographics/skeleton/skeleton.svg?v=8843ef56142548d3af2bd31dd1860c849c2b28f42bbf36a5159f7f67d887dd7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
