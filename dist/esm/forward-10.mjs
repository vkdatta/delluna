export const name="forward-10";
export const id="dl_7e5c77dcd5d2b98a41da";
export const url=new URL("../icons/media/playback-controls/forward-10/forward-10.svg?v=220dcf2804763d2ee39de37f06dc756ab41723421bf865edda6422bbfa058e0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
