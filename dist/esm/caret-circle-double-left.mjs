export const name="caret-circle-double-left";
export const id="dl_3c43084db9bf430189f5";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-left/caret-circle-double-left.svg?v=bc67e66eea9e26cd08a7f292c3ffe889beb0df9132557b74e2b5ccf00bd85779",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
