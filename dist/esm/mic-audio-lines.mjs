export const name="mic-audio-lines";
export const id="dl_14efff81c80e4aa88e18";
export const url=new URL("../icons/media/audio-devices-volume/mic-audio-lines/mic-audio-lines.svg?v=e012f992b508de23475ebd5f0a3419d920cafeabb28cc8e12c44b638ecf619fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
