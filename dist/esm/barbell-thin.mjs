export const name="barbell-thin";
export const id="dl_2ae8dcec4f4b42a5a8f1";
export const url=new URL("../icons/health-medical/fitness-wellness/barbell/barbell-thin.svg?v=4b26ddb8517578316d924bdfb81c025b2ad5c33910b5655d4700fa819f91c591",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
