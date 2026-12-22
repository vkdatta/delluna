export const name="eyedropper-sample-duotone";
export const id="dl_de31d2ae710f47aa95a6";
export const url=new URL("../icons/drawing-design/drawing-tools/eyedropper-sample/eyedropper-sample-duotone.svg?v=b45171ddee8721cdb776a8bd40c92ca25959f4268215c968ee564c63439d4c64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
