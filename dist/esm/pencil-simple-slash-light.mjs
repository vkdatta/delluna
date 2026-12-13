export const name="pencil-simple-slash-light";
export const id="dl_198e5cf7013e47c3ad37";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple-slash/pencil-simple-slash-light.svg?v=1ce91491298c33a14e705774584ae0be5b07976964244c1b2d023eef42ccc6a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
