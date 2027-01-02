export const name="filter-frames";
export const id="dl_e8fcfeb61cf83af02806";
export const url=new URL("../icons/media/image-editing/filter-frames/filter-frames.svg?v=6245c192e31012f5331f49567432917ce16e85eb0a6c4485a633747c4ee2b84d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
