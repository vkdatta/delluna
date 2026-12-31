export const name="arrow-big-right-thin";
export const id="dl_46a72bb5bf9e46e7985f";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right-thin.svg?v=9b76db0e1a62a7697cb50420740b2ecea76c468ade2f6baf9b1d06d906c2959e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
