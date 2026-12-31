export const name="paint-brush-broad-light";
export const id="dl_454b50fe74694e4c8d0e";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-broad/paint-brush-broad-light.svg?v=cc2e30edad5cc579d1f93b29a5400a07553fde7eac57a93e3fd7c9917560dfc8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
