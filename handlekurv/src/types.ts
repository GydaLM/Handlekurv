export type Dispatch = (type: 'product-count-changed', id: string, count: number) => void;

export type OrderLine = {
    id: string,
    productName: string,
    count: number,
    price: number,
}

export type ProductCountChangeDetail = {
    id: string,
    count: number,
}

export function totalPrice(orderLine : OrderLine) : number {
        return orderLine.price * orderLine.count;
    }