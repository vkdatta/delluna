export const name="burst-mode";
export const id="dl_5db4264c2aa8bd840670";
export const url=new URL("../icons/media/image-editing/burst-mode/burst-mode.svg?v=7c6c230e8ef544bcef1d632406a8e45f0767eec7c59a79ee98835059444938ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
