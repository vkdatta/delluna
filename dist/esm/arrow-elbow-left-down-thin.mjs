export const name="arrow-elbow-left-down-thin";
export const id="dl_8d9f36c835f04716a2d2";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down-thin.svg?v=d2b4f737c26c9f4616a676dd15ba62a64545c3e90243315e41331c06cfae095f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
