export const name="7k-fill";
export const id="dl_73b22fc8bae1b1992ed0";
export const url=new URL("../icons/media/video-resolution/7k/7k-fill.svg?v=eed7528fe89a4127fd1d6e0848298636edfa76c3c47f6c46e49dde114e23fe9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
