export const name="paint-brush-light";
export const id="dl_f9f020bfda2b469291b3";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush/paint-brush-light.svg?v=ea97c2fedc94b4d907fdbac110ec0a35689eae7b1f44a6d146df234a3af9d76e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
