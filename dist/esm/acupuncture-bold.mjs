export const name="acupuncture-bold";
export const id="dl_1961cb2d3b8e463f8090";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture-bold.svg?v=383b66502aa71be23d1dca05aaee78b83e5328b963363cc77afd40c2abe31c69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
