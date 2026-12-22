export const name="playlist-fill";
export const id="dl_97a5406ff1bc4ecca463";
export const url=new URL("../icons/media/music-audio/playlist/playlist-fill.svg?v=b8ad53f3252623824dfe18d3c2399aae119736905d16c739ea6d733f45e9d7db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
