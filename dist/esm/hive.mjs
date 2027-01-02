export const name="hive";
export const id="dl_1af6b9d89e6c0614129d";
export const url=new URL("../icons/nature/animals-insects/hive/hive.svg?v=d8a7b640dbf8776d5f35b75f43aa76ba25a5851cbfe515186e6988693ed8c31d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
