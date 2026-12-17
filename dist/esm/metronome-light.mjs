export const name="metronome-light";
export const id="dl_c4db1bdd370944c2ba30";
export const url=new URL("../icons/media/music-audio/metronome/metronome-light.svg?v=8baa61d8904c97cbcf11c0388557a3cf6d1936db897fb9ca1953f5550132984c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
