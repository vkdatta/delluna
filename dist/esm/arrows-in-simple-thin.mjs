export const name="arrows-in-simple-thin";
export const id="dl_ae96e0778c6e4864bb08";
export const url=new URL("../icons/arrows/swap-sync/arrows-in-simple/arrows-in-simple-thin.svg?v=806f24d26cd3ccd94f3deb234dcaece8c37a69b8699d620380f4c2eaf2bb38ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
