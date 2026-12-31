export const name="hand-grabbing-thin";
export const id="dl_9a6fb2fc9cf941a1ae93";
export const url=new URL("../icons/people/hands-gestures/hand-grabbing/hand-grabbing-thin.svg?v=53cfdf95ac6bb6555fc25992082f92d9c4a6c6b67d2c657a203105bce111034c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
