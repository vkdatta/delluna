export const name="bottom-app-bar-fill";
export const id="dl_8a998825a66fc82ba5ad";
export const url=new URL("../icons/mobile/apps/bottom-app-bar/bottom-app-bar-fill.svg?v=8be00150cceb8f69907cf5118720da7a3e52a5b96d6dcddc6bbe5b523fdbadce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
