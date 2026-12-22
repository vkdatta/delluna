export const name="box-arrow-down-thin";
export const id="dl_76b5f7a0655142d7ada3";
export const url=new URL("../icons/ui/layout-panels/box-arrow-down/box-arrow-down-thin.svg?v=27a708561b0aff5143bd88cd6538e4e53e434f10b2d57026587fde4546969b71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
