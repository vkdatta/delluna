export const name="gallery-horizontal-end";
export const id="dl_1fba4281eae64f7fb5e1";
export const url=new URL("../icons/media/images-gallery/gallery-horizontal-end/gallery-horizontal-end.svg?v=bcbe7325b01c7eabb00e068a316ceb217f9c497337d55ce3d6d8866dbbd757d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
