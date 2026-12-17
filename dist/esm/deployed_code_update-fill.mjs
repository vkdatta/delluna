export const name="deployed_code_update-fill";
export const id="dl_7cbfc474bbe85eacc3e5";
export const url=new URL("../icons/development/code/deployed_code_update/deployed_code_update-fill.svg?v=1ed2c16d4e697d61fa9903468309f230f69c9d52443f40ac14adce5be5e67bb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
