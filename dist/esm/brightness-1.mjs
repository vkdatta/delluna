export const name="brightness-1";
export const id="dl_7df2c589e6f46bf81353";
export const url=new URL("../icons/ui/display-theme/brightness-1/brightness-1.svg?v=549e591ab46e862036ee3cfd7f4dbab86140f82b5c8304c2751a23041a12d6a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
