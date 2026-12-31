export const name="arrow-big-right-dash-light";
export const id="dl_69f004660580421a85e8";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash-light.svg?v=02080fe147b77dc38e29f3e4b617a8f68c03fc3e9acf1a7e39dc5e6b82ecf237",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
