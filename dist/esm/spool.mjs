export const name="spool";
export const id="dl_7cd7dac745604f5caab4";
export const url=new URL("../icons/drawing-design/drawing-tools/spool/spool.svg?v=67741120721b45cebc9a0b55275100c8e9bf45e5338a4b97023daf1ec1ee7489",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
