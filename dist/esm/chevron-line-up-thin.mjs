export const name="chevron-line-up-thin";
export const id="dl_060e0c7893c9422093e9";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up-thin.svg?v=aa4a5527a2ce952bfe0ea1a70d53e4449eba4cdd645ff43dcc0724e8092ad76a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
