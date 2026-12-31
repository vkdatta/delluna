export const name="skip-forward-circle-light";
export const id="dl_a336999a66f75c587676";
export const url=new URL("../icons/media/playback-controls/skip-forward-circle/skip-forward-circle-light.svg?v=124cf6ca48eeeb8b8fd1d22909774011c4dfb5ee1e44f6b81d722d37ba4a3a10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
