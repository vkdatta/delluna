export const name="steps-thin";
export const id="dl_a6909c4b3351fa31acfd";
export const url=new URL("../icons/files-storage/files/assets/steps/steps-thin.svg?v=5f9153b9501a4d5f7ffb481a0c4d692d7b36f7ef8b8d8bd03a1a4409ed21769a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
