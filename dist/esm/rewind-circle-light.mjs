export const name="rewind-circle-light";
export const id="dl_06971c2e3f1a4f358849";
export const url=new URL("../icons/media/playback-controls/rewind-circle/rewind-circle-light.svg?v=cab9837061e239c6951e5af5bfd1ef01bdd73aa284305729f5a82998fec34684",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
