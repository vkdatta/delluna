export const name="media-output-fill";
export const id="dl_6e5c67ca02bc5a9aa3c2";
export const url=new URL("../icons/media/music-audio/media-output/media-output-fill.svg?v=3a61aa2d367776757edda09a251fa32dc44ccc875f4f6d70afeb0d56f65267f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
