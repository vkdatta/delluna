export const name="stream-fill";
export const id="dl_8efa44d9127ff5a1fc88";
export const url=new URL("../icons/media/video-cinema/stream/stream-fill.svg?v=878699ba5efd79c60a2fbff75a32d8657d0976744396c0eb3e1f10178e82cdf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
