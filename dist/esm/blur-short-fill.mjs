export const name="blur-short-fill";
export const id="dl_ce703f8ec941bd725525";
export const url=new URL("../icons/media/image-editing/blur-short/blur-short-fill.svg?v=6dc6fdd6c68328180048ffdbd4ed2d43990d44d7f8528b64db62dc8bd3d16bb8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
