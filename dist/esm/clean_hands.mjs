export const name="clean_hands";
export const id="dl_a059d5a45b2606f535e2";
export const url=new URL("../icons/people/hands-gestures/clean_hands/clean_hands.svg?v=3878f52ab93db4ce82aa64d4381eb881c9e3519ff6b8cebfbe692d40d1772383",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
