export const name="doorbell_3p";
export const id="dl_7faf511f444e8c6c3c8a";
export const url=new URL("../icons/smart-home/sensors-detectors/doorbell_3p/doorbell_3p.svg?v=edac9beb80a6387ff9493657f1d89b99d034144f881be824bb042b7d5fe414aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
