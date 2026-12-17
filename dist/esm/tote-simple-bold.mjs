export const name="tote-simple-bold";
export const id="dl_bb18b900a6089726c719";
export const url=new URL("../icons/smart-home/doors-windows-furniture/tote-simple/tote-simple-bold.svg?v=9f5e2b5a327b33f12350a77a20189ad57d4b56b9e4065e00f214f27ff9fb987f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
