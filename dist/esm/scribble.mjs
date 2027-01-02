export const name="scribble";
export const id="dl_b60a96c95081183877ff";
export const url=new URL("../icons/drawing-design/drawing-tools/scribble/scribble.svg?v=de994ea1cf8dfa1acdf35940e26d0555a48c5dc56bb36f2c6fde9d755ef7fd1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
