export const name="screen-share";
export const id="dl_10ec64591c455d850a1e";
export const url=new URL("../icons/mobile/screen-display/screen_share/screen-share/screen-share.svg?v=fd3dad8d7e3e73ed5b5925d26ae22c1b12b8b7fead4985d0420b3d92644c455b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
