export const name="chevron-last-bold";
export const id="dl_6ca4cf64c57441b087eb";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last-bold.svg?v=629b248daaf0d9ad26f6a83daf625b75a280eb53168e36503ab161342274ccb4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
