export const name="diagonal-spark-plus";
export const id="dl_e1d38e7e673cff87a34a";
export const url=new URL("../icons/math/operators/diagonal-spark-plus/diagonal-spark-plus.svg?v=d91994882a008c499d03d1adc154f321ff32195ac07835ad2c2cb0eab7406b33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
