export const name="bolt";
export const id="dl_ebe8e6b27c85e655141c";
export const url=new URL("../icons/tools-energy/power-electricity/bolt/bolt.svg?v=9127d558a8a5d0adfbebdfbf5375e55e5792a2823f43e8b29f39a63db8ac5c61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
