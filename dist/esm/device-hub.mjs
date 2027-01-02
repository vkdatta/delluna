export const name="device-hub";
export const id="dl_b79e3f0e85641ad2d092";
export const url=new URL("../icons/mobile/connectivity/device-hub/device-hub.svg?v=15927c5dd31addae1f96435c3d1cc336fb866b6e456c463a70d90e3069381334",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
