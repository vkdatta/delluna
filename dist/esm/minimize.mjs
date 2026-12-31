export const name="minimize";
export const id="dl_73f8f3ea83d44494a2ce";
export const url=new URL("../icons/arrows/expand-collapse/minimize/minimize.svg?v=6299ffc78461736a6be47870b815828dbc2d1138df4a7d6cfafb9baff7c21aa4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
