export const name="ink-eraser-fill";
export const id="dl_29cdad02e4d2a57f8818";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-eraser/ink-eraser-fill.svg?v=0a7485982e747d55cecd46f06de6d16aac7dea218ac7f4c82648036113161cb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
