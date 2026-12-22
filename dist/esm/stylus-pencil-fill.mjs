export const name="stylus-pencil-fill";
export const id="dl_8ff2f083fee7a2faad9a";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pencil/stylus-pencil-fill.svg?v=1293c577bc0eb3799396fc0d09db32b8a926dad2961598fdd3daa767e6ec1c74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
