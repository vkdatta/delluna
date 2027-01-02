export const name="stairs-2";
export const id="dl_eb4c0a92b9a23346bf52";
export const url=new URL("../icons/smart-home/doors-windows-furniture/stairs-2/stairs-2.svg?v=1c77ca4511a02e963de2ecb5f1af526bd54a1d4f0cfd6ac1ce557ff49d240059",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
