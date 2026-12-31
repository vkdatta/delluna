export const name="arrow-elbow-right-up-light";
export const id="dl_01180db228314a519a0b";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up-light.svg?v=932d1c6d0e48a61f842c62b8267e6250bb411462c68d10591ff7cced04d0173b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
