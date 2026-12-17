export const name="toolbox-thin";
export const id="dl_90bd59d6daf4ef58df6c";
export const url=new URL("../icons/tools-energy/hand-tools/toolbox/toolbox-thin.svg?v=ef1656f0017d06d1315c6133462eadf4983030a6b62741722ed7aa564800e20f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
