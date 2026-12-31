export const name="frame-corners-bold";
export const id="dl_8598cf9544534529856b";
export const url=new URL("../icons/ui/layout-panels/frame-corners/frame-corners-bold.svg?v=274d850ee7d8f66ad9b42bece47d2c797f8cf5148b89bcbb098268042daa0b16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
