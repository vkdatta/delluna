export const name="private-connectivity-fill";
export const id="dl_b6f42a189ec80ee6f0aa";
export const url=new URL("../icons/mobile/connectivity/private-connectivity/private-connectivity-fill.svg?v=e41fe5455bc1fc2d82258a7381b9cac715bd9d7e60620727c601c08a64590738",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
