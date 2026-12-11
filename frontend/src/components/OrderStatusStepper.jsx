const STEPS = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];

function OrderStatusStepper({ status }) {
  if (status === 'Cancelled') {
    return (
      <div className="order-cancelled-banner">
        <span className="status-pill cancelled">Cancelled</span>
        <span>This order was cancelled.</span>
      </div>
    );
  }

  const activeIndex = STEPS.indexOf(status);

  return (
    <div className="order-stepper" aria-label={`Order status: ${status}`}>
      {STEPS.map((step, index) => {
        const isDone = activeIndex >= index;
        const isCurrent = activeIndex === index;
        return (
          <div
            key={step}
            className={`order-step ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
          >
            <div className="order-step-dot">{isDone ? '✓' : index + 1}</div>
            <span>{step}</span>
          </div>
        );
      })}
    </div>
  );
}

export default OrderStatusStepper;
