export const name="acupuncture-light";
export const id="dl_c8cf81adb5944a868e14";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture-light.svg?v=b012a9a3f846d885e26dac31c432cb7103827e256acf38047820650978630535",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
