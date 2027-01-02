export const name="folded-hands";
export const id="dl_63b7a43be8b8e7ac437a";
export const url=new URL("../icons/people/hands-gestures/folded-hands/folded-hands.svg?v=6c1341fc016f9cdcd4f23aa9118d0658c6f46dfa1983be4a09861a85bb12187b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
