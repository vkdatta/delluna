export const name="scatter-plot";
export const id="dl_b59bda9aa5b21c7600c6";
export const url=new URL("../icons/data-charts/charts/scatter-plot/scatter-plot.svg?v=8d964bccf79e900e4bfd581bd2e8af74de51c761f5ac189bdfe1c6a45215f53a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
