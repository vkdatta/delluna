export const name="hive-fill";
export const id="dl_e949fa011306250e4399";
export const url=new URL("../icons/nature/animals-insects/hive/hive-fill.svg?v=059576ba16a6a53d67fb275968f37ce9c43acfe8d5dd7eb21d2bb64e35cac2c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
