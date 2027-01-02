export const name="light-mode-fill";
export const id="dl_1ae156946b53357fcc8d";
export const url=new URL("../icons/ui/display-theme/light-mode/light-mode-fill.svg?v=f962164e77d6796226e7938c0481c5d8d0e38a84b90233cb08be0f41ba91951b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
