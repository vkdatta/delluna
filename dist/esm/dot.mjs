export const name="dot";
export const id="dl_4913e895bf24418b8cb2";
export const url=new URL("../icons/shapes/lines-dots-patterns/dot/dot.svg?v=63d078fc0fa39237506fcd8ef48d484bf396b7c26f7f2024243eefe91d5db82d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
