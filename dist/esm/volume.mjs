export const name="volume";
export const id="dl_3f3d1200c14b479ab182";
export const url=new URL("../icons/media/audio-devices-volume/volume/volume.svg?v=10b42213d02c42f16b295a73bc0d71f8d05a2c6cd32cc95cf7aadf84936b9e30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
