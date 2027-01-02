export const name="split-scene-right-fill";
export const id="dl_eecb77507e342e3063a1";
export const url=new URL("../icons/ui/layout-panels/split-scene-right/split-scene-right-fill.svg?v=fd5eafc557d67005452bdc8f77b30d6810d729597d9237a5d580a1c00a1af1d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
