export const name="light";
export const id="dl_00fc33e3e837cac43409";
export const url=new URL("../icons/smart-home/lighting/light/light.svg?v=9e7ef59df971e20ce2a2c80d1673e037a011b6c5d41331b3ef23662615813c27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
