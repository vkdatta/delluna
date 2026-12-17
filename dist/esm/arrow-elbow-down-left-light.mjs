export const name="arrow-elbow-down-left-light";
export const id="dl_1c718e6a60c64d0a97fc";
export const url=new URL("../icons/arrows/straight/arrow-elbow-down-left/arrow-elbow-down-left-light.svg?v=08ef4038bf185c132ad04ca4048efa81ab47ee603c52d8f17ac795c5b7ebca63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
