export const name="flowchart";
export const id="dl_4903cf629ee3f5528c75";
export const url=new URL("../icons/development/code/flowchart/flowchart.svg?v=12ce6c999ed3269dd2af0b01d449606f3d33f5720babf14e467c17d4431d9708",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
