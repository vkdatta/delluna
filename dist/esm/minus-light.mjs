export const name="minus-light";
export const id="dl_93d4e157b0254f7e9589";
export const url=new URL("../icons/math/operators/minus/minus-light.svg?v=6ae8184346320ed2efc54c34739d56a463f3c441ae1790260957dee18428e4eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
