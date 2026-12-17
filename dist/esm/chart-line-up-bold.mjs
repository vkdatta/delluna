export const name="chart-line-up-bold";
export const id="dl_d4902ceae7794c668d7e";
export const url=new URL("../icons/data-charts/charts/chart-line-up/chart-line-up-bold.svg?v=a0ade3a6d60b5cb7fdf6b9f5415b9f6329a3f6d69ddce6c35bc6b88cd7b78b57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
