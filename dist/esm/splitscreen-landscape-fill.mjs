export const name="splitscreen-landscape-fill";
export const id="dl_f946e5908095a1d656a2";
export const url=new URL("../icons/ui/layout-panels/splitscreen-landscape/splitscreen-landscape-fill.svg?v=496187bd353a23406c731ae5b4c84b2dc15f8189eb73dff73f798c67b04fbcfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
