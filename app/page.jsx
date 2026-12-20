import {items} from './catalog';
export default function Catalog(){
 return <main><h1>Stock</h1><ul>{items.map(i=><li key={i.sku}>{i.sku} · {i.name}</li>)}</ul></main>
}
