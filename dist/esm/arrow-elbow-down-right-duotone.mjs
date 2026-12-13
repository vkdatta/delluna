export const name="arrow-elbow-down-right-duotone";
export const id="dl_ede73f7a7ebf40dc9393";
export const url=new URL("../icons/arrows/straight/arrow-elbow-down-right/arrow-elbow-down-right-duotone.svg?v=fdfedc5fd6fff889356e9a3a6ee31c3ec84eda4bc19905603ac254b8cd70590f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
