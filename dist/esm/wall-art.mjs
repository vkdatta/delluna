export const name="wall-art";
export const id="dl_8ded06f1523b2e35879c";
export const url=new URL("../icons/drawing-design/drawing-tools/wall-art/wall-art.svg?v=a0ac97748fffb475719b2a49d922ed4620a2fc207aed512543fea509111d6c1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
