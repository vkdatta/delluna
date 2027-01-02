export const name="reset-tv";
export const id="dl_b35468da8b552dca91ee";
export const url=new URL("../icons/media/video-cinema/reset-tv/reset-tv.svg?v=d856b283e48679ace4aec83cfee2ef0b4dc73955a587fb1797d5d518967028c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
