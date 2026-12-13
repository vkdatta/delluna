export const name="skull_list-fill";
export const id="dl_2613d88875e50cc496fc";
export const url=new URL("../icons/text-editing/lists/skull_list/skull_list-fill.svg?v=9326109615105ec584b24d816a930b9685eb6b0a4a080ae4c0a00ce99784b915",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
