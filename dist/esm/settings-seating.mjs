export const name="settings-seating";
export const id="dl_53ac3495d96f0cff8fe5";
export const url=new URL("../icons/ui/settings/settings-seating/settings-seating.svg?v=e57a4e86d879b80f2fbec800527a234b046b652368b70c12dae888d98bc99749",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
