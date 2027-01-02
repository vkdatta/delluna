export const name="farsight-digital";
export const id="dl_26d8b7b9db8fc59eb373";
export const url=new URL("../icons/smart-home/nest-devices/farsight-digital/farsight-digital.svg?v=d596f5525a75997115773a8c620f964ab07a2d7dd5fe15e22c33b3edb7a52f7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
