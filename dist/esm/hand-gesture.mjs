export const name="hand-gesture";
export const id="dl_232b2a6b8cce7382a88b";
export const url=new URL("../icons/people/hands-gestures/hand-gesture/hand-gesture.svg?v=20ce0d50ad8630aaee595ce9b422520676751e9655f8c687d901491e6a431347",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
