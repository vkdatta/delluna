export const name="battery-charging-fill";
export const id="dl_3ae2a5afff3e4e4abbee";
export const url=new URL("../icons/mobile/battery/battery-charging/battery-charging-fill.svg?v=041fcce41bc99626b9db245e225cc081111fe302b1e7376c3b07598be92704fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
