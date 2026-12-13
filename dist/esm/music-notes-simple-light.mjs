export const name="music-notes-simple-light";
export const id="dl_2e05fb67c1c544b5be32";
export const url=new URL("../icons/media/music-audio/music-notes-simple/music-notes-simple-light.svg?v=b4c229feb64e4f1dc8a8571da7ca5c55a6bbd077494f2a026209e3e5b40d5e53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
