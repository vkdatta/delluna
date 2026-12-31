export const name="headset-light";
export const id="dl_5ed172f147164bbf8e02";
export const url=new URL("../icons/media/audio-devices-volume/headset/headset-light.svg?v=4fcc4d8ab450cf0c623e98420a9b8e3e4a6f81c80cbe2c8e040ce0cfc26178c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
