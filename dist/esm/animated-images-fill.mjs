export const name="animated-images-fill";
export const id="dl_b92b5ed36668eb98db0b";
export const url=new URL("../icons/media/images-gallery/animated-images/animated-images-fill.svg?v=cbaca9b346f274f83b42d5fbcc82a09ca958b8fb79f2d6e09f659d8901bdac43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
