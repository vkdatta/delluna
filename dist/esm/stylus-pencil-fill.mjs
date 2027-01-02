export const name="stylus-pencil-fill";
export const id="dl_8ff2f083fee7a2faad9a";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pencil/stylus-pencil-fill.svg?v=85f2330749eddc02e19926c8f78699f59aaece15ee10af0c289881dab09b9779",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
