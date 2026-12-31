export const name="brightness-empty";
export const id="dl_17ba965801c463e5eab7";
export const url=new URL("../icons/ui/display-theme/brightness-empty/brightness-empty.svg?v=6b0ae930d71b27273faf96c82f7efefc8cd2bcb0fa82d1a2bdab809143dcdde6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
