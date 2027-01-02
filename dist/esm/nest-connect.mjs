export const name="nest-connect";
export const id="dl_23b70665a7fcfbccebe8";
export const url=new URL("../icons/smart-home/nest-devices/nest-connect/nest-connect.svg?v=d0ce9d8a1d3a12d8dcaf5780429290f6caff11e9defcd85e39362099a42ff5a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
