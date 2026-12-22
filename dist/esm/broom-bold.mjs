export const name="broom-bold";
export const id="dl_330b1c30e5464c1caeb2";
export const url=new URL("../icons/smart-home/appliances-kitchen/broom/broom-bold.svg?v=1832df84481164eb448b996befd705f87d61f6917a1b632d515ecff9a6b08028",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
