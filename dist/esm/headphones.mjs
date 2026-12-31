export const name="headphones";
export const id="dl_30782f176d514024a4b9";
export const url=new URL("../icons/media/audio-devices-volume/headphones/headphones.svg?v=7f331d274c46065cf4e2957338050fc8a9bc52a05ea3212bd1a0faf1f147461a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
