export const name="arrows-out-bold";
export const id="dl_53037649dc754c0287df";
export const url=new URL("../icons/arrows/swap-sync/arrows-out/arrows-out-bold.svg?v=0ca920a5995da8e36ac9f744766f95adf63c781968b6f989539a95e93060c62d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
