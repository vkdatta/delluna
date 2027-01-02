export const name="paragliding-fill";
export const id="dl_2e2325abecc1d86a8aa6";
export const url=new URL("../icons/transport/air-sea/paragliding/paragliding-fill.svg?v=39265a5352dc325190f4be328827b9aaef56beea05bd20fca448a5616664e6c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
