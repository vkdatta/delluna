export const name="grip";
export const id="dl_21cc8c3de46343a9853c";
export const url=new URL("../icons/ui/menus-navigation/grip/grip.svg?v=a334d980825e6c2cf128ed4c7b21237d2203cc022e430f5cfc6c1598848a6585",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
