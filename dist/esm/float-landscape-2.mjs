export const name="float-landscape-2";
export const id="dl_bedab43939ccf60151f7";
export const url=new URL("../icons/ui/layout-panels/float-landscape-2/float-landscape-2.svg?v=c18f23e28a595e2ffb18a4498b4523cc9d0d12d79e5b02099604a4600c7617e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
