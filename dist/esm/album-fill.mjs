export const name="album-fill";
export const id="dl_b11ca92a4e6c412089d0";
export const url=new URL("../icons/media/music-audio/album/album-fill.svg?v=8420f2649bc3ba1e482ae0743b6cbe7686ec1e9920526712c50109f394f8c4c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
