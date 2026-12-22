export const name="photo-size-select-large";
export const id="dl_4c4444a3c08b3cc2d88a";
export const url=new URL("../icons/media/images-gallery/photo-size-select-large/photo-size-select-large.svg?v=faf8335adae83a9d2d99c97e646f7360ec1f44d3cde2b6d35a666a32fceaa7ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
