export const name="gif-thin";
export const id="dl_6b8000722b384f8fbff6";
export const url=new URL("../icons/media/video-cinema/gif/gif-thin.svg?v=521b463eda116938ae804103faa484ef1e0e27e63b7f3c6876ff4a919d48e769",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
