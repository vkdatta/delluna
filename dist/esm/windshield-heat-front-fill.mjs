export const name="windshield-heat-front-fill";
export const id="dl_f64f300292e6a6fe73dd";
export const url=new URL("../icons/transport/cars-road/windshield-heat-front/windshield-heat-front-fill.svg?v=bc63e77e0aba7517bcb0d42056f3954d1c4634fe06c3ea0748db0d3ec6c20074",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
