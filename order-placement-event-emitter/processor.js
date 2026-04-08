const EventEmitter = require('events');
const stockData = require('./stock-list.json');

class OrderProcessor extends EventEmitter {
    placeOrder(orderData) {
        const { orderNumber, lineItems } = orderData;

        this.emit('PROCESSING_STARTED', orderNumber);

        if (!lineItems || !lineItems.length) {
            this.emit('PROCESSING_FAILED', { orderNumber, reason: 'LINEITEMS_EMPTY' });
        }

        for (const lineItem of lineItems) {
            const stockItem = stockData.find(item => item.id === lineItem.itemId) || {};

            if (lineItem.quantity > stockItem.stock) {
                this.emit('PROCESSING_FAILED', {
                    orderNumber,
                    itemId: lineItem.itemId,
                    reason: 'INSUFFICIENT_STOCK'
                });
            }
        }

        this.emit('PROCESSING_SUCCESS', orderNumber);
    }
}

module.exports = OrderProcessor;
