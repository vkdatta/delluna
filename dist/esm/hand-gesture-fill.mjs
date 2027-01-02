export const name="hand-gesture-fill";
export const id="dl_b7ae6384ce618412a78a";
export const url=new URL("../icons/people/hands-gestures/hand-gesture/hand-gesture-fill.svg?v=7260e6ce64cb74dc391cc4f3aec2dcad62de67a6210fdaf583c53783ea33ef98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
