export const name="ink-highlighter-fill";
export const id="dl_49d19e6bbd8e7a3341d3";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter/ink-highlighter-fill.svg?v=e37232cb511307a9a883186312c90519a9562f8c762668c1e5bcdc9f3301f48f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
