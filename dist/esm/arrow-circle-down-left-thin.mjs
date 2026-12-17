export const name="arrow-circle-down-left-thin";
export const id="dl_a1fc30702bba4fe69972";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down-left/arrow-circle-down-left-thin.svg?v=55964bfa5eb58eb6af890afc58b6d819a9dc730d4caa15d1a2e4ad4a7b64bda0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
