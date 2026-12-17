export const name="nut";
export const id="dl_15afbf7964894214a0f0";
export const url=new URL("../icons/tools-energy/hand-tools/nut/nut.svg?v=51c5183ef1072c9489d6acd1cba6b9936a8b2f2688d293760aa2624c470b6ead",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
