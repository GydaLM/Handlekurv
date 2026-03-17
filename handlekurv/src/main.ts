import { CreateCart } from "./Cart";
import type { OrderLine } from "./types";

customElements.define('cart-component', CreateCart);

const app = document.querySelector('#app')!;
let ol : OrderLine = {id: 'a', productName: 'x', count: 3, price: 500};

    app.innerHTML = /*HTML*/ `
        <cart-component></cart-component>
    `

// app.innerHTML = /*HTML*/ `
//     <cart-item order-line='{"id": "a", "productName": "x", "count": 3, "price": 500}'></cart-item>
// `