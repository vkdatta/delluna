export const name="browse-gallery";
export const id="dl_b8650df0bb0c8b744632";
export const url=new URL("../icons/ui/windows-tabs/browse-gallery/browse-gallery.svg?v=0b3fff18c4c0377fbb754c2093746eb4826d0cf836505afd6873bb97a1a1713c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
