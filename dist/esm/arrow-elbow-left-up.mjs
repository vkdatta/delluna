export const name="arrow-elbow-left-up";
export const id="dl_878c0241197044d5b900";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up.svg?v=7aadf8104f1cb4ad078c44a12bcad5e1b88a48eefe536902c328d19abec09465",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
