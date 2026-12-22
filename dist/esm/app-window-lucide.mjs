export const name="app-window-lucide";
export const id="dl_71ded04ce09a49d0bd2a";
export const url=new URL("../icons/mobile/apps/app-window-lucide/app-window-lucide.svg?v=2078581c2c6aa18cf7aa7a8b65e7745a5c066d62462c3f725bff1215e0525fe5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
