export const name="chart-bar";
export const id="dl_287bd184d9504a00bc93";
export const url=new URL("../icons/data-charts/charts/chart-bar/chart-bar.svg?v=f8ed75a6457792596e6f90893984bfd211db3e2a58129ddf69340b32802a03ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
