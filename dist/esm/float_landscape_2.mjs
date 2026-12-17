export const name="float_landscape_2";
export const id="dl_bedab43939ccf60151f7";
export const url=new URL("../icons/ui/layout-panels/float_landscape_2/float_landscape_2.svg?v=a4a2d27599886ce1fe60cfde766a5a74044f8bad39e9d11dc734ff0c59311da5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
