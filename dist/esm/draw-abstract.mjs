export const name="draw-abstract";
export const id="dl_9270a8f8b93fddea2d20";
export const url=new URL("../icons/drawing-design/drawing-tools/draw-abstract/draw-abstract.svg?v=49204c85ed521e4a594b1face580b1f809e1f5fbf0781ab63cb11cb3e71abb89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
