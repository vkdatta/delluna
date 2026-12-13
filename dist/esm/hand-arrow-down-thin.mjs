export const name="hand-arrow-down-thin";
export const id="dl_21d24ac5777343469c1d";
export const url=new URL("../icons/people/hands-gestures/hand-arrow-down/hand-arrow-down-thin.svg?v=6f1bd67d9ff668ecb9c29b700f368ca60b2ce280fc33a430578c05c17b059108",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
