export const name="cancel-fill";
export const id="dl_acb0954e715c0c750d31";
export const url=new URL("../icons/ui/actions/cancel/cancel-fill.svg?v=c85a87311fb25a2d5d97a6b12ce0dac6c9f250c0587fe5af98c8da73e9e55995",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
