export const name="gallery-vertical-end";
export const id="dl_f5c16e9647e04d8f855d";
export const url=new URL("../icons/media/images-gallery/gallery-vertical-end/gallery-vertical-end.svg?v=201bd00760e8c025e1497cb9fd733523e8fa11144998d3768f54e17dfaef2f51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
