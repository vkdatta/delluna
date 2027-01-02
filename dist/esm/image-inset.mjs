export const name="image-inset";
export const id="dl_48113ea5a1620a958c6c";
export const url=new URL("../icons/media/images-gallery/image-inset/image-inset.svg?v=12755fa38e563be8d2244e865f6a6cd50659a100c2b413aa2821cab551166ab6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
