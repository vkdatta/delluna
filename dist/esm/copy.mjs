export const name="copy";
export const id="dl_77480153d3db17f90317";
export const url=new URL("../icons/ui/actions/copy/copy.svg?v=c4aa30062dfd4e1e2c68ad113e4d55eb0ddb7e6fbdffb7ccdb734c91812f695f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
