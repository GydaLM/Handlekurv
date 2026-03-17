import { type OrderLine, type ProductCountChangeDetail, totalPrice } from "./types";
import { CartItem } from "./CartItem";
import { BaseComponent } from "./BaseComponent";

customElements.define('cart-item', CartItem);

export class CreateCart extends BaseComponent {
    
    orderLines : OrderLine[] = [
        {
            id: '1',
            productName: 'Google Pixel 10a deksel',
            count: 2,
            price: 419},
        {
            id: '2',
            productName: 'Google Pixel 10a',
            count: 1,
            price: 6_690},
    ];

    connectedCallback(): void {
        this.addEventListener('product-count-changed', (event) => {
            const customEvent = event as CustomEvent<ProductCountChangeDetail>;
            const { id, count } = customEvent.detail;

            if (count === 0) {
                this.orderLines = this.orderLines.filter(ol => ol.id !== id);
            } else {
                const ol = this.orderLines.find(ol => ol.id === id)!;
                ol.count = count;
            }
            this.render();
        });

        this.render();
    }
    
    render(): void {
        const totalPriceNumber = this.orderLines.reduce((total, ol) => total + totalPrice(ol), 0);
        this.shadowRoot!.innerHTML = /*HTML*/`
        <table>
            <tr>
                <th>Produkt</th>
                <th>Antall</th>
                <th>Pris</th>
                <th>Totalt</th>
            </tr>
            <tbody id="cart-items"></tbody>
            <tr>
                <th>Sum</th>
                <th></th>
                <th></th>
                <th style="text-align: right">${totalPriceNumber.toLocaleString()}</th>
            </tr>
        </table>
        `;
        const tbody = this.shadowRoot!.querySelector('#cart-items')!;
        this.orderLines.forEach(ol => { 
            const cartItem = document.createElement('cart-item') as CartItem;
            cartItem.setProperty('order-line', ol);
            tbody.appendChild(cartItem);
        });
    }
}