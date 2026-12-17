export const name="arrow-elbow-up-left-thin";
export const id="dl_d1f036782b254ec19333";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-left/arrow-elbow-up-left-thin.svg?v=70c85d2c12e2a8ac7805833391251b787995e42af062011d86068857383c9cee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
