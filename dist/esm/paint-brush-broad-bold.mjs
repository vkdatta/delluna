export const name="paint-brush-broad-bold";
export const id="dl_2e77d5027b7f43bcbdfa";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-broad/paint-brush-broad-bold.svg?v=b287958b725c6297c7357b7df471b6a5f099b690e4b97e72a62d4e13564392f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
