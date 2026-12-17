export const name="pencil-simple-slash-fill";
export const id="dl_d051be338c56469f8d7d";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple-slash/pencil-simple-slash-fill.svg?v=788cba4a20ba56daa6d3d1ccd1901d66e9e032c99c07d26ca588b6fbcab6f29d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
