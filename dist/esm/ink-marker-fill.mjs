export const name="ink-marker-fill";
export const id="dl_de12ac569444282032c8";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-marker/ink-marker-fill.svg?v=9ba9ea6268315e281acd411f233398bfbfdcf2a28ad25bbfa41c61548890ccf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
