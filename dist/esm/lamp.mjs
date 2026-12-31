export const name="lamp";
export const id="dl_a680ce91714e4c719be8";
export const url=new URL("../icons/smart-home/lighting/lamp/lamp.svg?v=abd8c6b5e17afc662e2650f85dd8d677ef69245af31d09289d004bc0d365bc84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
