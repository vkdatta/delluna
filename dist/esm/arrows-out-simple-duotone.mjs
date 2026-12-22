export const name="arrows-out-simple-duotone";
export const id="dl_882179cb25d84332b111";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-simple/arrows-out-simple-duotone.svg?v=74b0d15a4f3b800091907d459fc5d9cab5d8ba2cae5776dc8df9fbb21f8eb1fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
