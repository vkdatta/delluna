export const name="dot-chevron-bold";
export const id="dl_78a1505c2cb74452b801";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron-bold.svg?v=0d00a1ab3908072f382858f250da7f18bba2578045a04b3bae87d1cfb93b07d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
