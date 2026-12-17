export const name="anchor-bold";
export const id="dl_4bd846c025d54273bef3";
export const url=new URL("../icons/transport/air-sea/anchor/anchor-bold.svg?v=9023bb22d93906e33f34b279de7b36c9b3469f35afe06c52a8b76a500099fc78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
