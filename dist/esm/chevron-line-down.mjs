export const name="chevron-line-down";
export const id="dl_039a4721f60347db9e2b";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down.svg?v=058fac65a834ea691d62189fd529bcf58313b16a24c83a5c308497da75b609fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
