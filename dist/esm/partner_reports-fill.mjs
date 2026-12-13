export const name="partner_reports-fill";
export const id="dl_9c41435ec08670a37601";
export const url=new URL("../icons/finance-commerce/advertising/partner_reports/partner_reports-fill.svg?v=7b210beab28efc51bfda0482b40b233b50e0f9300bdbdcb5a7672dda0758e207",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
