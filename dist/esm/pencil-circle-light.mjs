export const name="pencil-circle-light";
export const id="dl_85bc4ce7d00a4bfe8948";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-circle/pencil-circle-light.svg?v=6dbd0f40467165cdfa213e35a2142ff8c48078cf52c600403cd652cd206f3fba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
