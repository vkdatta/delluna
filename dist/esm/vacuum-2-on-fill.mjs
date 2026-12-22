export const name="vacuum-2-on-fill";
export const id="dl_02942cfe67c1f36d3bd9";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2-on/vacuum-2-on-fill.svg?v=d225b61088a585a4258fd1ff78069c4a195ce6fa66cbb5ed97bcef20a974ae22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
