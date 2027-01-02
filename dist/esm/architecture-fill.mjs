export const name="architecture-fill";
export const id="dl_00675b17116ada54982a";
export const url=new URL("../icons/tools-energy/hand-tools/architecture/architecture-fill.svg?v=ec6c245cee48d6e28e34f124313fe3d30ca4abe2536f00647fd4929aab53f17a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
