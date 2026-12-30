export const name="chevron-line-down-bold";
export const id="dl_0085a162f2ea43b3af10";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down-bold.svg?v=6c15de7af9aaecbeb850fd5eeaaa8e91e3e67290eec2f9995377a2a84abbc2fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
