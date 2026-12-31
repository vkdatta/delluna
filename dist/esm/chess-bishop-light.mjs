export const name="chess-bishop-light";
export const id="dl_44d077837bfe4b0ab296";
export const url=new URL("../icons/icons/chess-bishop/chess-bishop-light.svg?v=d1df3a53de44d2670e94cb348127f6f044f49a0456d6e5fe804c316cffccdca9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
