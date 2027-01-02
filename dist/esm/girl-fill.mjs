export const name="girl-fill";
export const id="dl_3305d549dcfa95173d53";
export const url=new URL("../icons/people/body-demographics/girl/girl-fill.svg?v=c940a1056255b085099e423547d1bf098e0be35079526a90d93ee86ea637f402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
