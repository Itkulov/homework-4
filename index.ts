type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  isUrgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (typeof order.name !== 'string' || order.name.trim() === '') {
    return "название не может быть пустым";
  }
  if (typeof order.price !== 'number' || !Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgencyCost = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;
  
  return { subtotal, deliveryCost, urgencyCost, total };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  
  if (error) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

  const { subtotal, deliveryCost, urgencyCost, total } = calculateOrder(order);
  console.log(`${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyCost} | итого: ${total}`);
}

const orders: Order[] = [
  { name: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", isUrgent: false },
  { name: "Футболка", price: 1200, quantity: 2, delivery: "courier", isUrgent: true },
  { name: "Значок", price: 150, quantity: 0, delivery: "pickup", isUrgent: false },
  { name: "Плакат", price: -100, quantity: 1, delivery: "courier", isUrgent: false }
];

orders.forEach(order => printOrder(order));