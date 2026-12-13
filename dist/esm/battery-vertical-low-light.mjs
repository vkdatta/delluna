export const name="battery-vertical-low-light";
export const id="dl_4ac57fa6a3b947f2956a";
export const url=new URL("../icons/mobile/battery/battery-vertical-low/battery-vertical-low-light.svg?v=04567eafad37f5b92cfa921fc3d8076f5c7d5e8f10f06a93b272ee38ed17b091",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
