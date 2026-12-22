export const name="stop-screen-share-fill";
export const id="dl_c6a4c9d463b80b05f9ea";
export const url=new URL("../icons/media/playback-controls/stop-screen-share/stop-screen-share-fill.svg?v=8a41eb921f4148191a7ce8fac088f95fae3ce2e95e98d5a5e003cfad0eaa95e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
