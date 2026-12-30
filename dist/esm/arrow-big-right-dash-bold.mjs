export const name="arrow-big-right-dash-bold";
export const id="dl_d4a442df8b874d80b48d";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash-bold.svg?v=d53d563a6db5d91de9ed7025d5f5750e884b5a4f90ef83bd7d1e4ac33164478d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
