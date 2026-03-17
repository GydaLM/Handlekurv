import { BaseComponent } from "./BaseComponent";
import type { OrderLine, ProductCountChangeDetail } from "./types";
import { totalPrice } from "./types";

export class CartItem extends BaseComponent{
    static observedAttributes = ["order-line"]; //Navn vi har lagd og observedAttributes kommer fra BaseComponents

    render(): void {
        const orderLine : OrderLine = this.getProperty('order-line');
        this.shadowRoot!.innerHTML = /*HTML*/`
            <tr>
                <td>${orderLine.productName}</td>
                <td>
                    <button>▼</button>
                    ${orderLine.count.toLocaleString()}
                    <button>▲</button>
                </td>
                <td style="text-align: right">${orderLine.price.toLocaleString()}</td>
                <td style="text-align: right">${totalPrice(orderLine).toLocaleString()}</td>
                <td><button>x</button></td>
            </tr>
            `;
        const btns = this.shadowRoot!.querySelectorAll('button')!
        const downBtn = btns[0];
        const upBtn = btns[1];
        const deleteBtn = btns[2];
        downBtn.addEventListener('click',
            () => this.dispatchCustomEvent<ProductCountChangeDetail>(
                'product-count-changed',
                {id: orderLine.id, count: orderLine.count - 1}
            ));
        upBtn.addEventListener('click',
            () => this.dispatchCustomEvent<ProductCountChangeDetail>(
                'product-count-changed',
                {id: orderLine.id, count: orderLine.count + 1}
            ));
        deleteBtn.addEventListener('click',
            () => this.dispatchCustomEvent<ProductCountChangeDetail>(
                'product-count-changed',
                {id: orderLine.id, count: 0}
            ));
        }
}


// export function createCartItem(orderLine: OrderLine, dispatch: Dispatch): HTMLElement {
//     const el = document.createElement('tr');
//     el.innerHTML = /*HTML*/`
//         <td>${orderLine.productName}</td>
//         <td>
//             <button>▼</button>
//             ${orderLine.count.toLocaleString()}
//             <button>▲</button>
//         </td>
//         <td style="text-align: right">${orderLine.price.toLocaleString()}</td>
//         <td style="text-align: right">${orderLine.totalPrice().toLocaleString()}</td>
//         <td><button>x</button></td>    
//     `;
//     const btns = el.querySelectorAll('button')!
//     const downBtn = btns[0];
//     const upBtn = btns[1];
//     const deleteBtn = btns[2];
//     downBtn.addEventListener('click',
//         () => dispatch('product-count-changed', orderLine.id, orderLine.count - 1));
//     upBtn.addEventListener('click',
//         () => dispatch('product-count-changed', orderLine.id, orderLine.count + 1));
//     deleteBtn.addEventListener('click',
//         () => dispatch('product-count-changed', orderLine.id, 0));

//     return el;
// }