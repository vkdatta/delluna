export const name="tv-options-edit-channels";
export const id="dl_4e33a15cbf21423d5396";
export const url=new URL("../icons/media/video-cinema/tv-options-edit-channels/tv-options-edit-channels.svg?v=185f7daea71aba6d07a8121108627d84be9ecc066e087591458570170096b5ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
