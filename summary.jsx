function BurnSummary({ exercise, duration, caloriesPerMinute }) {
  const totalBurn = duration && caloriesPerMinute
    ? duration * caloriesPerMinute
    : 0;

  return (
    <div>
      <h2>Burn Summary</h2>
      <p>Exercise: {exercise}</p>
      <p>Duration: {duration} minutes</p>
      <p>Calories Per Minute: {caloriesPerMinute}</p>
      <p><strong>Total Calories Burned: {totalBurn}</strong></p>
    </div>
  );
}

export default BurnSummary;
