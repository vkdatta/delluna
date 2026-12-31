export const name="pants-bold";
export const id="dl_da4cf698c9e348c3b84d";
export const url=new URL("../icons/leisure/fashion/pants/pants-bold.svg?v=8bde60ca5089bf13888fe534449c3bcbb1d78efa5f7efee09dff71f77352bfec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
