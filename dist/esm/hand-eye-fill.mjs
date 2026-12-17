export const name="hand-eye-fill";
export const id="dl_20698bb714ea442f8923";
export const url=new URL("../icons/people/hands-gestures/hand-eye/hand-eye-fill.svg?v=8fdefe041d68f7634c9be4adbd39d2b05205d5a133ec104b4c8dd9299a08e3bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
