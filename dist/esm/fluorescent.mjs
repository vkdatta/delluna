export const name="fluorescent";
export const id="dl_7313e7daa73928c42120";
export const url=new URL("../icons/smart-home/lighting/fluorescent/fluorescent.svg?v=0e35070eae0d2e8e162b140968c496028f57fe6b1a30338c4d464e247c3140e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
