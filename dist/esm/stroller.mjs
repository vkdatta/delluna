export const name="stroller";
export const id="dl_34d02cb3f7d021f5949b";
export const url=new URL("../icons/transport/cars-road/stroller/stroller.svg?v=0447d7448a5b589b06ff918e072a44b131b714dfb584eb7899cdeca6f85a6903",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
