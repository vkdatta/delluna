export const name="format-strikethrough-fill";
export const id="dl_f111fbdd40fa2b741ce1";
export const url=new URL("../icons/text-editing/formatting/format-strikethrough/format-strikethrough-fill.svg?v=ea76777206fd90d22efbd60f27785b7fc5e612f9c6fdb9e08385344a8fdee06d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
