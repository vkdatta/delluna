export const name="duo-fill";
export const id="dl_76ad8f8770da05ea3455";
export const url=new URL("../icons/media/video-cinema/duo/duo-fill.svg?v=c567ec026127d9c3cb4f348dc8fbdce37ae44307af0ca4eccee4ac27217174f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
