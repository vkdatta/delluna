export const name="diamond-percent";
export const id="dl_56125e3c902144eba676";
export const url=new URL("../icons/symbols/ratings-favorites/diamond-percent/diamond-percent.svg?v=36ab2a510be49651dc3c9535f49f1b76a15c2a9e8cb6f46e262391c52d419b23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
