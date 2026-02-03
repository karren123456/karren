import { useState } from "react";
import WorkoutForm from "./WorkoutForm";
import BurnSummary from "./BurnSummary";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div>
      <h1>Workout Tracker</h1>

      <WorkoutForm
        exercise={exercise}
        duration={duration}
        caloriesPerMinute={caloriesPerMinute}
        setExercise={setExercise}
        setDuration={setDuration}
        setCaloriesPerMinute={setCaloriesPerMinute}
        clearLog={clearLog}
      />

      <BurnSummary
        exercise={exercise}
        duration={duration}
        caloriesPerMinute={caloriesPerMinute}
      />
    </div>
  );
}

export default App;
