export const name="ink-selection-fill";
export const id="dl_9f8153143e88e924cb19";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-selection/ink-selection-fill.svg?v=18ec200ea6f8de4fc9f06b6b083512b98712f254e71d9782b79ee2f765894f60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
