export const name="paint-bucket-bold";
export const id="dl_64f19a8857744d92be5c";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-bucket/paint-bucket-bold.svg?v=63ffa67c86fbd83a8c81ba2ba74ef1b8fcc5c8d1b4dd673b29cd0c9458225d1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
