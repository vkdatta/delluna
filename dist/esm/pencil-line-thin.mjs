export const name="pencil-line-thin";
export const id="dl_cfa5368f7fe7428e9ae9";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-line/pencil-line-thin.svg?v=e3fc4451fedb94b6df4cdd5923bf793726de288111ad9d588a2ebdd935d25856",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
