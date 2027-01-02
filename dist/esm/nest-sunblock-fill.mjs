export const name="nest-sunblock-fill";
export const id="dl_cfe085a84e5060621306";
export const url=new URL("../icons/smart-home/nest-devices/nest-sunblock/nest-sunblock-fill.svg?v=6eed41adf1b6a4bda903f4b79e649a175117806e194207a12228f2c95944d887",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
