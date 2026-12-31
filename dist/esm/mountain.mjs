export const name="mountain";
export const id="dl_5f68bbb237314da7b205";
export const url=new URL("../icons/nature/space-landscape-fire/mountain/mountain.svg?v=dd62433f19df62b6343cf26622029162d67446e2a991772086e58a5e1872d772",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
