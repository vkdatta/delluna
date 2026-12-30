export const name="chevrons-left-duotone";
export const id="dl_b5771f789345415fad55";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left-duotone.svg?v=dde3db648cbaea7d5c90317270344abb35ac2c83889b13f728fe5b20e8a03ba8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
