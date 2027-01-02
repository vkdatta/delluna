export const name="detector-smoke-fill";
export const id="dl_a48bdd867da7eb9b2c3f";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-smoke/detector-smoke-fill.svg?v=23c43d166bdc7d3cd3a13618d8c56893be4e212b73419a4a11975a3ed280cfaa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
