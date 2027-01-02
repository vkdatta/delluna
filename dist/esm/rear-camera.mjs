export const name="rear-camera";
export const id="dl_ce35ce0e10592dacaced";
export const url=new URL("../icons/media/photography-camera/rear-camera/rear-camera.svg?v=a5d9e742f46d394496a2a37a21c7efc69a5ec6e08e9e2072557d7d7d74831fb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
