export const name="bluetooth-slash-thin";
export const id="dl_c6277c66669a4cf7891a";
export const url=new URL("../icons/mobile/connectivity/bluetooth-slash/bluetooth-slash-thin.svg?v=ea8961c948ab4dc78c9aa652b407676aa8e659be7e14c7b348deb6fbb679eb0f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
