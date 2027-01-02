export const name="clean-hands";
export const id="dl_a059d5a45b2606f535e2";
export const url=new URL("../icons/people/hands-gestures/clean-hands/clean-hands.svg?v=ea690a51a3c0872ec0f53e44d6c03ce34f5179993aefe676528a4e764dd5d72c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
