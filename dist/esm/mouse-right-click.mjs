export const name="mouse-right-click";
export const id="dl_557fba0e024744a79df3";
export const url=new URL("../icons/devices/computers/mouse-right-click/mouse-right-click.svg?v=12d3c5a060d6dca15dfcf099a9d1d59d21474de75fa99b224cde8415651127df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
