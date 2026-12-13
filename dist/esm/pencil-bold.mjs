export const name="pencil-bold";
export const id="dl_050ce0ff9ec84d1c90f7";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil/pencil-bold.svg?v=213b46bd1151be92d8d2543f19ff153d37087f25b017e076b6bfbe59468b7855",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
