export const name="valve";
export const id="dl_7027f6a61ff99a1f7cc6";
export const url=new URL("../icons/tools-energy/hand-tools/valve/valve.svg?v=82d4f37088d1a5f9575e60a58624e0d03633231754600622e26319e442c84ff6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
