export const name="roundabout-left-fill";
export const id="dl_28c1412588d19624ae79";
export const url=new URL("../icons/arrows/straight/roundabout-left/roundabout-left-fill.svg?v=0ee4f937d42c97919c7fe7aef809b27a738d2fd4b242e43b336acc5cd6df5a8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
