export const name="air-traffic-control-fill";
export const id="dl_33f95e6dd0174f4b8e57";
export const url=new URL("../icons/nature/weather/air-traffic-control/air-traffic-control-fill.svg?v=e3ce1e899c5ae947014e31102ec5c3ec9d09488ea7f6ddd205fd49ba01fb71af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
