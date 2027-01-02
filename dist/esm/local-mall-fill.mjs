export const name="local-mall-fill";
export const id="dl_20808859a7f2ef51e899";
export const url=new URL("../icons/finance-commerce/shopping-retail/local-mall/local-mall-fill.svg?v=918b3376361676612b749c7114326636356a174d70eeccac62cf7838bdc02eab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
