export const name="switch-camera-fill";
export const id="dl_7de195d972727f1fc839";
export const url=new URL("../icons/media/photography-camera/switch-camera/switch-camera-fill.svg?v=632bab9d32f0ac47703760beb4c7217d59b5f9d2a9191a6ca25e40f421566b4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
