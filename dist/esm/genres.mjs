export const name="genres";
export const id="dl_64143a4f55a1fca7a261";
export const url=new URL("../icons/media/music-audio/genres/genres.svg?v=ed07aa6e9594285c842ca65cad1fbfaa96ac892e56991a33abf19e5fa309b50a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
