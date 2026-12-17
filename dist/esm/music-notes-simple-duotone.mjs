export const name="music-notes-simple-duotone";
export const id="dl_fa3a5f53ab20448a9a0b";
export const url=new URL("../icons/media/music-audio/music-notes-simple/music-notes-simple-duotone.svg?v=7f8e2740d9cad9651801fb66b9356a5ae91aa15795c867eeab32e0af9e4f9236",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
