export const name="headset";
export const id="dl_a7567e94afbb4daca79b";
export const url=new URL("../icons/media/audio-devices-volume/headset/headset.svg?v=3a86ee72df05170ec79331aea595db3edc97d3ab01cf51c2da1ff85f65e73088",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
