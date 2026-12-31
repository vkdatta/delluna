export const name="playlist-duotone";
export const id="dl_05d5ee37d3cc4076b7fb";
export const url=new URL("../icons/media/music-audio/playlist/playlist-duotone.svg?v=28b0b4c37200e88cf0ece1c0a26d913b0476c450304bb6c113c29afc4efd7e75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
