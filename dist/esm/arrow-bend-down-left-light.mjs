export const name="arrow-bend-down-left-light";
export const id="dl_92dacd9569a344f783ca";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-left/arrow-bend-down-left-light.svg?v=62c6fbdf58b514fe7a2925627f460d7fdfb582fa30d0625a1cc9aa1d6b41e986",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
