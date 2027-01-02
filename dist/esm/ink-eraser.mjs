export const name="ink-eraser";
export const id="dl_7f62fff06079855e820b";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-eraser/ink-eraser.svg?v=3c5755fb156877144022d24da171cdd68976f2408fc1a936bcc6cb89c094f4c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
