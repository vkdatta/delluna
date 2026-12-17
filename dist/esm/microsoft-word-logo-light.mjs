export const name="microsoft-word-logo-light";
export const id="dl_7a15683b920348caa1e7";
export const url=new URL("../icons/brands/logos/microsoft-word-logo/microsoft-word-logo-light.svg?v=0fd65238f4fd9921e8958745741a37f9ef5553ff1f664e906973b795cb514d15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
