export const name="detector-smoke";
export const id="dl_296571a1afab7b1693db";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-smoke/detector-smoke.svg?v=b3e69a56677d8ed68167b093d654c7006e4f0c37f688dc715dedd5d9e2c1af7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
